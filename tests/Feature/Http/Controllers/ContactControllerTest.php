<?php

namespace Tests\Feature\Http\Controllers;

use App\Models\Contact;
use App\Notifications\ContactReceived;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Notification;
use Tests\TestCase;

class ContactControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_contact_submission_is_saved_and_not_sent_to_tracking_services(): void
    {
        Notification::fake();
        Http::preventStrayRequests();

        $response = $this->postJson(route('contact.store'), [
            'name' => 'Ada Lovelace',
            'email' => 'ada@example.com',
            'message' => 'Please send me more information.',
        ]);

        $response->assertCreated()->assertJson(['ok' => true]);

        $contact = Contact::query()->where('email', 'ada@example.com')->firstOrFail();
        $this->assertModelExists($contact);
        $this->assertSame('website-contact-form', $contact->source);
        Notification::assertSentTo($contact, ContactReceived::class);
        Http::assertNothingSent();
    }
}

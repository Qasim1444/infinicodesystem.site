<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Support\SiteData;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $today = now()->toDateString();
        $entries = [
            ['path' => '/', 'priority' => '1.0', 'changefreq' => 'weekly'],
            ['path' => '/about', 'priority' => '0.7', 'changefreq' => 'monthly'],
            ['path' => '/services', 'priority' => '0.9', 'changefreq' => 'weekly'],
            ['path' => '/industries', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/work', 'priority' => '0.8', 'changefreq' => 'weekly'],
            ['path' => '/blog', 'priority' => '0.9', 'changefreq' => 'weekly'],
            ['path' => '/contact', 'priority' => '0.6', 'changefreq' => 'monthly'],
            ['path' => '/consultation', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/services/ai-automation', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/services/api-development', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/services/crm-erp-development', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/services/custom-software', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/services/laravel-development', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/services/pos-inventory', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/services/react-native-development', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/services/saas-development', 'priority' => '0.8', 'changefreq' => 'monthly'],

        ];

        foreach (SiteData::industries() as $industry) {
            $entries[] = [
                'path' => '/industries/'.$industry['slug'],
                'priority' => '0.7',
                'changefreq' => 'monthly',
            ];
        }

        foreach (BlogPost::query()->published()->get(['slug', 'updated_at', 'published_at']) as $post) {
            $entries[] = [
                'path' => '/blog/'.$post->slug,
                'priority' => '0.7',
                'changefreq' => 'monthly',
                'lastmod' => ($post->updated_at ?? $post->published_at ?? now())->toDateString(),
            ];
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
        foreach ($entries as $entry) {
            $loc = 'https://infinicodesystem.site'.$entry['path'];
            $xml .= '<url>';
            $xml .= '<loc>'.htmlspecialchars($loc, ENT_XML1, 'UTF-8').'</loc>';
            $xml .= '<lastmod>'.($entry['lastmod'] ?? $today).'</lastmod>';
            $xml .= '<changefreq>'.$entry['changefreq'].'</changefreq>';
            $xml .= '<priority>'.$entry['priority'].'</priority>';
            $xml .= '</url>';
        }
        $xml .= '</urlset>';

        return response($xml, 200)->header('Content-Type', 'application/xml; charset=UTF-8');
    }
}

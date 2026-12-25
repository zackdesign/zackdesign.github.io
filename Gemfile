source 'https://rubygems.org'

gem 'jekyll', '~> 4.4'
# main: 1.2.7 doesn't compile on Ruby 4.1 (eventmachine#1032); drop this line once a release does
gem 'eventmachine', github: 'eventmachine/eventmachine'

group :jekyll_plugins do
  gem 'jekyll-seo-tag'
  gem 'jekyll-sitemap'
  gem 'jekyll-feed'
  # main: the 2.1.x releases cap Ruby below 4.0; switch back to a release once one allows 4.x
  gem 'jekyll_picture_tag', github: 'rbuchberger/jekyll_picture_tag'
  gem 'jekyll-redirect-from'
end

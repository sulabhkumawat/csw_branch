import {defineType, defineField, defineArrayMember} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow Text', type: 'string', initialValue: 'Cinema. Grace. Purpose.'},
        {name: 'headline', title: 'Headline', type: 'string', initialValue: 'Chitra Shukla'},
        {name: 'subheadline', title: 'Sub-headline', type: 'string'},
        {name: 'backgroundImage', title: 'Background Image', type: 'image', options: {hotspot: true}},
        {name: 'ctaLabel', title: 'CTA Button Label', type: 'string', initialValue: 'Enter Her World'},
        {name: 'ctaHref', title: 'CTA Button Link', type: 'string', initialValue: '#world'},
      ],
    }),
    defineField({
      name: 'prologue',
      title: 'Prologue Section',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'quote', title: 'Quote Text', type: 'text'},
        {name: 'attribution', title: 'Attribution', type: 'string'},
      ],
    }),
    defineField({
      name: 'worldCards',
      title: '"Enter Her World" Cards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'label', title: 'Label', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
            {name: 'href', title: 'Link', type: 'string'},
            {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
          ],
          preview: {select: {title: 'title', subtitle: 'label'}},
        }),
      ],
    }),
    defineField({
      name: 'highlights',
      title: 'Featured Highlights',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'category', title: 'Category', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'excerpt', title: 'Excerpt', type: 'text'},
            {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
            {name: 'href', title: 'Link', type: 'string'},
          ],
          preview: {select: {title: 'title', subtitle: 'category'}},
        }),
      ],
    }),
    defineField({
      name: 'letterFromChitra',
      title: 'Letter from Chitra',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'quote', title: 'Quote', type: 'text'},
        {name: 'ctaLabel', title: 'CTA Label', type: 'string'},
        {name: 'ctaHref', title: 'CTA Link', type: 'string'},
      ],
    }),
    defineField({
      name: 'galleryImages',
      title: 'Gallery Preview Images',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [{name: 'alt', title: 'Alt Text', type: 'string'}],
        }),
      ],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {select: {title: 'hero.headline'}, prepare: () => ({title: 'Home Page'})},
})

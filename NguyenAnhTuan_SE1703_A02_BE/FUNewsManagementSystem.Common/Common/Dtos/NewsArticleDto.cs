using System;
using System.Collections.Generic;

namespace FUNewsManagementSystem.Common.Common.Dtos
{
    public class NewsArticleDto
    {
        public int NewsArticleId { get; set; }
        public string NewsTitle { get; set; }
        public string Headline { get; set; }
        public DateTime CreatedDate { get; set; }
        public string NewsContent { get; set; }
        public string NewsSource { get; set; }
        public int? CategoryId { get; set; }
        public bool NewsStatus { get; set; }
        public int? CreatedById { get; set; }
        public int? UpdatedById { get; set; }
        public DateTime? ModifiedDate { get; set; }
        public CategoryDto? Category { get; set; }
        public int TagCount { get; set; }
        public List<TagDto> Tags { get; set; } = new List<TagDto>();
    }
}

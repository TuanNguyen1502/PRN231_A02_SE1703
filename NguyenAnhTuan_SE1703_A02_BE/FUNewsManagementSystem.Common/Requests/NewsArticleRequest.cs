namespace FUNewsManagementSystem.Common.Requests
{
    public class NewsArticleRequest
    {
        public string NewsTitle { get; set; }
        public string Headline { get; set; }
        public string NewsContent { get; set; }
        public string NewsSource { get; set; }
        public int? CategoryId { get; set; }
        public bool NewsStatus { get; set; } = true;
        public int? CreatedById { get; set; }
        public int? UpdatedById { get; set; }

        public List<string> TagNames { get; set; } = new List<string>();
    }
}

(() => {
  const title = "Rashwan Academy | منصة رشوان التعليمية";

  const description =
    "Rashwan Academy منصة تعليمية لمساعدة الطلاب على التعلم والمراجعة من خلال المحاضرات والمواد التعليمية والاختبارات الإلكترونية.";

  document.title = title;

  const meta = document.createElement("meta");
  meta.name = "description";
  meta.content = description;

  document.head.appendChild(meta);
})();

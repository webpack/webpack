## tokenizes: tokens

```
enter:paragraph[0,230] enter:chunk-text[0,229] enter:data[0,32] exit:data[0,32] enter:data[32,84] exit:data[32,84] enter:data[84,191] exit:data[84,191] enter:data[191,229] exit:data[191,229] exit:chunk-text[0,229] exit:paragraph[0,230] enter:line-ending-blank[230,231] exit:line-ending-blank[230,231] enter:paragraph[231,603] enter:chunk-text[231,602] enter:data[231,340] exit:data[231,340] enter:data[340,475] exit:data[340,475] enter:data[475,602] exit:data[475,602] exit:chunk-text[231,602] exit:paragraph[231,603] end=603
```

## parses: tree

```
Root[0,603]
  children[0]: Definition[0,32] name="just-url" value="just-url" url[12,31]
  children[1]: Definition[32,84] name="url-with-short-title" value="url-with-short-title" url[56,75] title[77,82]
  children[2]: Definition[84,191] name="url-with-long-title" value="url-with-long-title" url[107,126] title[128,189]
  children[3]: Definition[191,230] name="empty-title" value="empty-title" url[206,225] title[227,227]
  children[4]: Definition[231,340] name="long" value="long" url[239,338]
  children[5]: Definition[340,475] name="long-with-title" value="long-with-title" url[359,458] title[460,473]
  children[6]: Definition[475,603] name="long-with-empty-title" value="long-with-empty-title" url[500,599] title[601,601]
```

## prints {"mode":"beautify"}: code

```
[just-url]: https://example.com

[url-with-short-title]: https://example.com "title"

[url-with-long-title]: https://example.com "a long, long title. It's really really long. Here have words."

[empty-title]: https://example.com ""

[long]: https://example.com/a-long-url/another-segment/yet-another-segment/a-really-long-file-name.php.aspx

[long-with-title]: https://example.com/a-long-url/another-segment/yet-another-segment/a-really-long-file-name.php.aspx "look a title!"

[long-with-empty-title]: https://example.com/a-long-url/another-segment/yet-another-segment/a-really-long-file-name.php.aspx ""
```

## prints {"mode":"copy"}: code

```
[just-url]: https://example.com
[url-with-short-title]: https://example.com "title"
[url-with-long-title]: https://example.com "a long, long title. It's really really long. Here have words."
[empty-title]: https://example.com "" 

[long]: https://example.com/a-long-url/another-segment/yet-another-segment/a-really-long-file-name.php.aspx 
[long-with-title]: https://example.com/a-long-url/another-segment/yet-another-segment/a-really-long-file-name.php.aspx "look a title!"
[long-with-empty-title]: https://example.com/a-long-url/another-segment/yet-another-segment/a-really-long-file-name.php.aspx ""

```

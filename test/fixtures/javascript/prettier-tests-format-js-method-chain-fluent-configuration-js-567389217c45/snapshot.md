## tokenizes: tokens

```
name[0,6] .[11,12] name[12,19] ([19,20] string[20,26|21,25]="Page" )[26,27] .[32,33] name[33,36] ([36,37] string[37,44|38,43]="title" ,[44,45] string[46,54|47,53]="string" )[54,55] .[60,61] name[61,65] ([65,66] string[66,75|67,74]="widgets" ,[75,76] string[77,85|78,84]="Widget" )[85,86] name[87,93] .[98,99] name[99,106] ([106,107] string[107,115|108,114]="Widget" )[115,116] .[121,122] name[122,125] ([125,126] string[126,133|127,132]="title" ,[133,134] string[135,143|136,142]="string" )[143,144] .[149,150] name[150,153] ([153,154] string[154,161|155,160]="color" ,[161,162] string[163,170|164,169]="Color" )[170,171] .[176,177] name[177,180] ([180,181] string[181,186|182,185]="foo" ,[186,187] string[188,193|189,192]="Foo" )[193,194] .[199,200] name[200,203] ([203,204] string[204,209|205,208]="bar" ,[209,210] string[211,216|212,215]="Bar" )[216,217] name[218,224] .[229,230] name[230,237] ([237,238] string[238,246|239,245]="Widget" )[246,247] .[252,253] name[253,256] ([256,257] string[257,264|258,263]="title" ,[264,265] string[266,274|267,273]="string" )[274,275] .[280,281] name[281,284] ([284,285] string[285,292|286,291]="color" ,[292,293] string[294,301|295,300]="Color" )[301,302] name[303,309] .[314,315] name[315,322] ([322,323] name[323,335] )[335,336] .[341,342] name[342,345] ([345,346] string[346,353|347,352]="title" )[353,354] .[359,360] name[360,364] ([364,365] )[365,366] end=367
```

## parses: tree

```
Program[0,367] sourceType="module"
  body[0]: ExpressionStatement[0,86]
    expression: CallExpression[0,86]
      callee: MemberExpression[0,65]
        object: CallExpression[0,55]
          callee: MemberExpression[0,36]
            object: CallExpression[0,27]
              callee: MemberExpression[0,19]
                object: Identifier[0,6] name="domain"
                property: Identifier[12,19] name="concept"
              arguments: Literal[20,26] value="Page" raw="'Page'"
            property: Identifier[33,36] name="val"
          arguments[0]: Literal[37,44] value="title" raw="'title'"
          arguments[1]: Literal[46,54] value="string" raw="'string'"
        property: Identifier[61,65] name="vals"
      arguments[0]: Literal[66,75] value="widgets" raw="'widgets'"
      arguments[1]: Literal[77,85] value="Widget" raw="'Widget'"
  body[1]: ExpressionStatement[87,217]
    expression: CallExpression[87,217]
      callee: MemberExpression[87,203]
        object: CallExpression[87,194]
          callee: MemberExpression[87,180]
            object: CallExpression[87,171]
              callee: MemberExpression[87,153]
                object: CallExpression[87,144]
                  callee: MemberExpression[87,125]
                    object: CallExpression[87,116]
                      callee: MemberExpression[87,106]
                        object: Identifier[87,93] name="domain"
                        property: Identifier[99,106] name="concept"
                      arguments: Literal[107,115] value="Widget" raw="'Widget'"
                    property: Identifier[122,125] name="val"
                  arguments[0]: Literal[126,133] value="title" raw="'title'"
                  arguments[1]: Literal[135,143] value="string" raw="'string'"
                property: Identifier[150,153] name="val"
              arguments[0]: Literal[154,161] value="color" raw="'color'"
              arguments[1]: Literal[163,170] value="Color" raw="'Color'"
            property: Identifier[177,180] name="val"
          arguments[0]: Literal[181,186] value="foo" raw="'foo'"
          arguments[1]: Literal[188,193] value="Foo" raw="'Foo'"
        property: Identifier[200,203] name="val"
      arguments[0]: Literal[204,209] value="bar" raw="'bar'"
      arguments[1]: Literal[211,216] value="Bar" raw="'Bar'"
  body[2]: ExpressionStatement[218,302]
    expression: CallExpression[218,302]
      callee: MemberExpression[218,284]
        object: CallExpression[218,275]
          callee: MemberExpression[218,256]
            object: CallExpression[218,247]
              callee: MemberExpression[218,237]
                object: Identifier[218,224] name="domain"
                property: Identifier[230,237] name="concept"
              arguments: Literal[238,246] value="Widget" raw="'Widget'"
            property: Identifier[253,256] name="val"
          arguments[0]: Literal[257,264] value="title" raw="'title'"
          arguments[1]: Literal[266,274] value="string" raw="'string'"
        property: Identifier[281,284] name="val"
      arguments[0]: Literal[285,292] value="color" raw="'color'"
      arguments[1]: Literal[294,301] value="Color" raw="'Color'"
  body[3]: ExpressionStatement[303,366]
    expression: CallExpression[303,366]
      callee: MemberExpression[303,364]
        object: CallExpression[303,354]
          callee: MemberExpression[303,345]
            object: CallExpression[303,336]
              callee: MemberExpression[303,322]
                object: Identifier[303,309] name="domain"
                property: Identifier[315,322] name="concept"
              arguments: Identifier[323,335] name="CONCEPT_NAME"
            property: Identifier[342,345] name="val"
          arguments: Literal[346,353] value="title" raw="'title'"
        property: Identifier[360,364] name="vals"
```

## prints {"mode":"beautify"}: code

```
domain.concept("Page").val("title", "string").vals("widgets", "Widget");
domain.concept("Widget").val("title", "string").val("color", "Color").val(
  "foo",
  "Foo"
)
  .val("bar", "Bar");
domain.concept("Widget").val("title", "string").val("color", "Color");
domain.concept(CONCEPT_NAME).val("title").vals();
```

## prints {"mode":"minify"}: code

```
domain.concept("Page").val("title","string").vals("widgets","Widget");domain.concept("Widget").val("title","string").val("color","Color").val("foo","Foo").val("bar","Bar");domain.concept("Widget").val("title","string").val("color","Color");domain.concept(CONCEPT_NAME).val("title").vals();
```

## prints {"mode":"copy"}: code

```
domain
    .concept('Page')
    .val('title', 'string')
    .vals('widgets', 'Widget')
domain
    .concept('Widget')
    .val('title', 'string')
    .val('color', 'Color')
    .val('foo', 'Foo')
    .val('bar', 'Bar')
domain
    .concept('Widget')
    .val('title', 'string')
    .val('color', 'Color')
domain
    .concept(CONCEPT_NAME)
    .val('title')
    .vals()

```

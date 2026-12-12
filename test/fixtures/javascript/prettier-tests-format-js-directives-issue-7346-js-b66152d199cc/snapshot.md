## tokenizes: tokens

```
([0,1] string[1,6|2,5]="bar" )[6,7] ;[7,8] comment[9,70|11,70|9,11]// `[71,72] template[72,75] `[75,76] ;[76,77] string[78,83|79,82]="bar" ;[83,84] comment[85,187|87,187|85,87]// string[188,191|189,190]="\"" ;[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: Literal[1,6] value="bar" raw="'bar'"
  body[1]: ExpressionStatement[71,77]
    expression: TemplateLiteral[71,76]
      quasis: TemplateElement[72,75] value={"raw":"foo","cooked":"foo"} tail
  body[2]: ExpressionStatement[78,84]
    expression: Literal[78,83] value="bar" raw="'bar'"
  body[3]: ExpressionStatement[188,192]
    expression: Literal[188,191] value="\"" raw="'\"'"
```

## prints {"mode":"beautify"}: code

```
;"bar";
`foo`;
"bar";
'"';
```

## prints {"mode":"minify"}: code

```
;"bar";`foo`;"bar";'"';
```

## prints {"mode":"copy"}: code

```
('bar'); // parens should not be removed to avoid becoming a directive
`foo`;
'bar'; // parens should be added, see https://github.com/prettier/prettier/issues/7346#issuecomment-574823604
'"';

```

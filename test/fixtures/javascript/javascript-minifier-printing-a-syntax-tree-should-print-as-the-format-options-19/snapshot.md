## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] string[5,47|6,46]="\n\r\t\b\f\u000b  ﻿\u0000 \u00001\\" ,[47,48] string[49,53|50,52]="a'" ,[53,54] string[55,59|56,58]="b\"" ,[59,60] string[61,68|62,67]="'\"\"" ][68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: ExpressionStatement[0,69]
    expression: AssignmentExpression[0,69] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,69]
        elements[0]: Literal[5,47] value="\n\r\t\b\f\u000b  ﻿\u0000 \u00001\\" raw="'\\n\\r\\t\\b\\f\\v\\u2028\\u2029\\ufeff\\0 \\x001\\\\'"
        elements[1]: Literal[49,53] value="a'" raw="\"a'\""
        elements[2]: Literal[55,59] value="b\"" raw="'b\"'"
        elements[3]: Literal[61,68] value="'\"\"" raw="\"'\\\"\\\"\""
```

## prints {"mode":"beautify"}: code

```
x = ["\n\r\t\b\f\v\u2028\u2029\ufeff\0 \x001\\", "a'", 'b"', '\'""'];
```

## prints {"mode":"minify"}: code

```
x=["\n\r\t\b\f\v\u2028\u2029\ufeff\0 \x001\\","a'",'b"','\'""'];
```

## prints {"mode":"copy"}: code

```
x = ['\n\r\t\b\f\v\u2028\u2029\ufeff\0 \x001\\', "a'", 'b"', "'\"\""]
```

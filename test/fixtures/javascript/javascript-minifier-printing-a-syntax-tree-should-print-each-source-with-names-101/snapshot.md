## tokenizes: tokens

```
name[0,1] =[2,3] null[4,8] ;[8,9] name[10,11] =[12,13] true[14,18] ;[18,19] name[20,21] =[22,23] false[24,29] ;[29,30] name[31,32] =[33,34] num[35,41]=1000n ;[41,42] name[43,44] =[45,46] num[47,51]=1n ;[51,52] name[53,54] =[55,56] string[57,62|58,61]="a'b" +/-[63,64] string[65,70|66,69]="a\"b" +/-[71,72] string[73,78|74,77]="'\"" +/-[79,80] string[81,108|82,107]="  ﻿\u0000\u00001" +/-[109,110] string[111,125|112,124]="\b\f\u000b\t\r\n" +/-[126,127] string[128,132|129,131]="\\" ;[132,133] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,8] raw="null"
  body[1]: ExpressionStatement[10,19]
    expression: AssignmentExpression[10,18] operator="="
      left: Identifier[10,11] name="y"
      right: Literal[14,18] value=true raw="true"
  body[2]: ExpressionStatement[20,30]
    expression: AssignmentExpression[20,29] operator="="
      left: Identifier[20,21] name="z"
      right: Literal[24,29] value=false raw="false"
  body[3]: ExpressionStatement[31,42]
    expression: AssignmentExpression[31,41] operator="="
      left: Identifier[31,32] name="w"
      right: Literal[35,41] value=1000n raw="1_000n"
  body[4]: ExpressionStatement[43,52]
    expression: AssignmentExpression[43,51] operator="="
      left: Identifier[43,44] name="v"
      right: Literal[47,51] value=1n raw="0b1n"
  body[5]: ExpressionStatement[53,133]
    expression: AssignmentExpression[53,132] operator="="
      left: Identifier[53,54] name="q"
      right: BinaryExpression[57,132] operator="+"
        left: BinaryExpression[57,125] operator="+"
          left: BinaryExpression[57,108] operator="+"
            left: BinaryExpression[57,78] operator="+"
              left: BinaryExpression[57,70] operator="+"
                left: Literal[57,62] value="a'b" raw="\"a'b\""
                right: Literal[65,70] value="a\"b" raw="'a\"b'"
              right: Literal[73,78] value="'\"" raw="'\\'\"'"
            right: Literal[81,108] value="  ﻿\u0000\u00001" raw="'\\u2028\\u2029\\ufeff\\0\\x001'"
          right: Literal[111,125] value="\b\f\u000b\t\r\n" raw="'\\b\\f\\v\\t\\r\\n'"
        right: Literal[128,132] value="\\" raw="'\\\\'"
```

## prints {"mode":"beautify"}: code

```
x = null;
y = true;
z = false;
w = 1000n;
v = 0b1n;
q = "a'b" + 'a"b' + "'\"" + "\u2028\u2029\ufeff\0\x001" + "\b\f\v\t\r\n" + "\\";
```

## prints {"mode":"minify"}: code

```
x=null;y=true;z=false;w=1000n;v=0b1n;q="a'b"+'a"b'+"'\""+"\u2028\u2029\ufeff\0\x001"+"\b\f\v\t\r\n"+"\\";
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x=null,y=!0,z=!1,w=1000n,v=0b1n,q="a'ba\"b'\"\u2028\u2029\ufeff\0\x001\b\f\v\t\r\n\\";
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x=null,y=!0,z=!1,w=1000n,v=0b1n,q="a'ba\"b'\"\u2028\u2029\ufeff\0\x001\b\f\v\t\r\n\\";
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x=null,y=!0,z=!1,w=1_000n,v=0b1n,q="a'ba\"b'\"\u2028\u2029\ufeff\0\x001\b\f\v\t\r\n\\";
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x=null,y=!0,z=!1,w=1000n,v=0b1n,q="a'ba\"b'\"\u2028\u2029\ufeff\0\x001\b\f\x0B\t\r\n\\"

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x=null,y=!0,z=!1,w=1000n,v=0b1n,q="a'ba\"b'\"\u2028\u2029\ufeff\0\x001\b\f\v\t\r\n\\";
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x=null,y=!0,z=!1,w=1000n,v=0b1n,q="a'ba\"b'\"\u2028\u2029\ufeff\0\x001\b\f\v\t\r\n\\";
```

## prints {"mode":"copy"}: code

```
x = null; y = true; z = false; w = 1_000n; v = 0b1n; q = "a'b" + 'a"b' + '\'"' + '\u2028\u2029\ufeff\0\x001' + '\b\f\v\t\r\n' + '\\';
```

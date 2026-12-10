## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] regexp[9,25|10,18|19,25]=/a\/b[/]c/gimsuy ,[25,26] name[27,28] =[29,30] regexp[31,43|32,42]=/<\/script>/ ,[43,44] name[45,46] =[47,48] name[49,50] in[51,53] regexp[54,57|55,56]=/x/ ;[57,58] name[59,60] =[61,62] num[63,65]=1 .[65,66] name[66,74] ([74,75] )[75,76] +/-[77,78] num[79,82] .[82,83] name[83,90] ([90,91] )[91,92] +/-[93,94] num[95,99]=16 .[99,100] name[100,101] +/-[102,103] num[104,107]=15 .[107,108] name[108,109] ;[109,110] end=110
```

## parses: tree

```
Program[0,110] sourceType="script"
  body[0]: VariableDeclaration[0,58] kind="var"
    declarations[0]: VariableDeclarator[4,25]
      id: Identifier[4,6] name="re"
      init: Literal[9,25] raw="/a\\/b[/]c/gimsuy"
    declarations[1]: VariableDeclarator[27,43]
      id: Identifier[27,28] name="x"
      init: Literal[31,43] raw="/<\\/script>/"
    declarations[2]: VariableDeclarator[45,57]
      id: Identifier[45,46] name="y"
      init: BinaryExpression[49,57] operator="in"
        left: Identifier[49,50] name="a"
        right: Literal[54,57] raw="/x/"
  body[1]: ExpressionStatement[59,110]
    expression: AssignmentExpression[59,109] operator="="
      left: Identifier[59,60] name="z"
      right: BinaryExpression[63,109] operator="+"
        left: BinaryExpression[63,101] operator="+"
          left: BinaryExpression[63,92] operator="+"
            left: CallExpression[63,76]
              callee: MemberExpression[63,74]
                object: Literal[63,65] value=1 raw="1."
                property: Identifier[66,74] name="toString"
            right: CallExpression[79,92]
              callee: MemberExpression[79,90]
                object: Literal[79,82] value=1.5 raw="1.5"
                property: Identifier[83,90] name="toFixed"
          right: MemberExpression[95,101]
            object: Literal[95,99] value=16 raw="0x10"
            property: Identifier[100,101] name="x"
        right: MemberExpression[104,109]
          object: Literal[104,107] value=15 raw="017"
          property: Identifier[108,109] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:104)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
var re=/a\/b[/]c/gimsuy,x=/<\/script>/,y=a in/x/;z="12"+16..x+15..x;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
var re=/a\/b[/]c/gimsuy,x=/<\/script>/,y=a in/x/;z="12"+16..x+15..x;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
var re=/a\/b[/]c/gimsuy,x=/<\/script>/,y=a in/x/;z="12"+0x10.x+017.x;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
var re=/a\/b[/]c/gimsuy,x=/<\/script>/,y=a in/x/
z="12"+16..x+15..x

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
var re=/a\/b[/]c/gimsuy,x=/<\/script>/,y=a in/x/;z="12"+16..x+15..x;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
var re=/a\/b[/]c/gimsuy,x=/<\/script>/,y=a in/x/;z="12"+16..x+15..x;
```

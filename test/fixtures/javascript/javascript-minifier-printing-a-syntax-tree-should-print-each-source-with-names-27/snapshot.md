## tokenizes: tokens

```
name[0,1] =[2,3] string[4,9|5,8]="a'b" +/-[10,11] string[12,17|13,16]="c\"d" +/-[18,19] string[20,26|21,25]="e\nf" +/-[27,28] string[29,37|30,36]=" " +/-[38,39] string[40,44|41,43]="\u0000" +/-[45,46] string[47,58|48,57]="</script>" +/-[59,60] string[61,67|62,66]="<!--" +/-[68,69] string[70,75|71,74]="-->" ;[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: ExpressionStatement[0,76]
    expression: AssignmentExpression[0,75] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,75] operator="+"
        left: BinaryExpression[4,67] operator="+"
          left: BinaryExpression[4,58] operator="+"
            left: BinaryExpression[4,44] operator="+"
              left: BinaryExpression[4,37] operator="+"
                left: BinaryExpression[4,26] operator="+"
                  left: BinaryExpression[4,17] operator="+"
                    left: Literal[4,9] value="a'b" raw="\"a'b\""
                    right: Literal[12,17] value="c\"d" raw="'c\"d'"
                  right: Literal[20,26] value="e\nf" raw="'e\\nf'"
                right: Literal[29,37] value=" " raw="'\\u2028'"
              right: Literal[40,44] value="\u0000" raw="'\\0'"
            right: Literal[47,58] value="</script>" raw="'</script>'"
          right: Literal[61,67] value="<!--" raw="'<!--'"
        right: Literal[70,75] value="-->" raw="'-->'"
```

## prints {"mode":"beautify"}: code

```
x =
  "a'b" + 'c"d' + "e\nf" + "\u2028" + "\0" + "<\/script>" + "\x3c!--" +
  "--\x3e";
```

## prints {"mode":"minify"}: code

```
x="a'b"+'c"d'+"e\nf"+"\u2028"+"\0"+"<\/script>"+"\x3c!--"+"--\x3e";
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x="a'bc\"de\nf\u2028\0<\/script>\x3c!----\x3e";
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x="a'bc\"de\nf\u2028\0<\/script>\x3c!----\x3e";
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x="a'bc\"de\nf\u2028\0<\/script>\x3c!----\x3e";
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x="a'bc\"de\nf\u2028\0<\/script>\x3c!----\x3e"

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x="a'bc\"de\nf\u2028\0<\/script>\x3c!----\x3e";
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x="a'bc\"de\nf\u2028\0<\/script>\x3c!----\x3e";
```

## prints {"mode":"copy"}: code

```
x = "a'b" + 'c"d' + 'e\nf' + '\u2028' + '\0' + '</script>' + '<!--' + '-->';
```

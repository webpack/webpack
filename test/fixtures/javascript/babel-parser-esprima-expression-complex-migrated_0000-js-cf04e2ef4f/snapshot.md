## tokenizes: tokens

```
name[0,1] ||[2,4] name[5,6] &&[7,9] name[10,11] |[12,13] name[14,15] ^[16,17] name[18,19] &[20,21] name[22,23] ==/!=/===/!==[24,26] name[27,28] </>/<=/>=[29,30] name[31,32] <</>>/>>>[33,36] name[37,38] +/-[39,40] name[41,42] *[43,44] name[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: LogicalExpression[0,46] operator="||"
      left: Identifier[0,1] name="a"
      right: LogicalExpression[5,46] operator="&&"
        left: Identifier[5,6] name="b"
        right: BinaryExpression[10,46] operator="|"
          left: Identifier[10,11] name="c"
          right: BinaryExpression[14,46] operator="^"
            left: Identifier[14,15] name="d"
            right: BinaryExpression[18,46] operator="&"
              left: Identifier[18,19] name="e"
              right: BinaryExpression[22,46] operator="=="
                left: Identifier[22,23] name="f"
                right: BinaryExpression[27,46] operator="<"
                  left: Identifier[27,28] name="g"
                  right: BinaryExpression[31,46] operator=">>>"
                    left: Identifier[31,32] name="h"
                    right: BinaryExpression[37,46] operator="+"
                      left: Identifier[37,38] name="i"
                      right: BinaryExpression[41,46] operator="*"
                        left: Identifier[41,42] name="j"
                        right: Identifier[45,46] name="k"
```

## prints {"mode":"beautify"}: code

```
a || b && c | d ^ e & f == g < h >>> i + j * k;
```

## prints {"mode":"minify"}: code

```
a||b&&c|d^e&f==g<h>>>i+j*k;
```

## prints {"mode":"copy"}: code

```
a || b && c | d ^ e & f == g < h >>> i + j * k

```

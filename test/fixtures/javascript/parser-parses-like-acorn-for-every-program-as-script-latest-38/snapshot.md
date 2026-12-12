## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ||[6,8] name[9,10] &&[11,13] name[14,15] |[16,17] name[18,19] ^[20,21] name[22,23] &[24,25] name[26,27] ==/!=/===/!==[28,30] name[31,32] ==/!=/===/!==[33,35] name[36,37] ==/!=/===/!==[38,41] name[42,43] ==/!=/===/!==[44,47] name[48,49] </>/<=/>=[50,51] name[52,53] </>/<=/>=[54,55] name[56,57] </>/<=/>=[58,60] name[61,62] </>/<=/>=[63,65] name[66,67] <</>>/>>>[68,70] name[71,72] <</>>/>>>[73,75] name[76,77] <</>>/>>>[78,81] name[82,83] +/-[84,85] name[86,87] +/-[88,89] name[90,91] *[92,93] name[94,95] /[96,97] name[98,99] %[100,101] name[102,103] **[104,106] name[107,108] ;[108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: ExpressionStatement[0,109]
    expression: AssignmentExpression[0,108] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[4,108] operator="||"
        left: Identifier[4,5] name="a"
        right: LogicalExpression[9,108] operator="&&"
          left: Identifier[9,10] name="b"
          right: BinaryExpression[14,108] operator="|"
            left: Identifier[14,15] name="c"
            right: BinaryExpression[18,108] operator="^"
              left: Identifier[18,19] name="d"
              right: BinaryExpression[22,108] operator="&"
                left: Identifier[22,23] name="e"
                right: BinaryExpression[26,108] operator="!=="
                  left: BinaryExpression[26,43] operator="==="
                    left: BinaryExpression[26,37] operator="!="
                      left: BinaryExpression[26,32] operator="=="
                        left: Identifier[26,27] name="f"
                        right: Identifier[31,32] name="g"
                      right: Identifier[36,37] name="h"
                    right: Identifier[42,43] name="i"
                  right: BinaryExpression[48,108] operator=">="
                    left: BinaryExpression[48,62] operator="<="
                      left: BinaryExpression[48,57] operator=">"
                        left: BinaryExpression[48,53] operator="<"
                          left: Identifier[48,49] name="j"
                          right: Identifier[52,53] name="k"
                        right: Identifier[56,57] name="l"
                      right: Identifier[61,62] name="m"
                    right: BinaryExpression[66,108] operator=">>>"
                      left: BinaryExpression[66,77] operator=">>"
                        left: BinaryExpression[66,72] operator="<<"
                          left: Identifier[66,67] name="n"
                          right: Identifier[71,72] name="o"
                        right: Identifier[76,77] name="p"
                      right: BinaryExpression[82,108] operator="-"
                        left: BinaryExpression[82,87] operator="+"
                          left: Identifier[82,83] name="q"
                          right: Identifier[86,87] name="r"
                        right: BinaryExpression[90,108] operator="%"
                          left: BinaryExpression[90,99] operator="/"
                            left: BinaryExpression[90,95] operator="*"
                              left: Identifier[90,91] name="s"
                              right: Identifier[94,95] name="t"
                            right: Identifier[98,99] name="u"
                          right: BinaryExpression[102,108] operator="**"
                            left: Identifier[102,103] name="v"
                            right: Identifier[107,108] name="w"
```

## prints {"mode":"beautify"}: code

```
x =
  a ||
  b &&
    c |
      d ^
        e &
          f == g != h === i !==
            j < k > l <= m >= n << o >> p >>> q + r - s * t / u % v ** w;
```

## prints {"mode":"minify"}: code

```
x=a||b&&c|d^e&f==g!=h===i!==j<k>l<=m>=n<<o>>p>>>q+r-s*t/u%v**w;
```

## prints {"mode":"copy"}: code

```
x = a || b && c | d ^ e & f == g != h === i !== j < k > l <= m >= n << o >> p >>> q + r - s * t / u % v ** w;
```

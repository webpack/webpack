## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] num[15,17]=1n /[18,19] num[20,22]=0n ;[22,23] num[24,26]=2n **[27,29] +/-[30,31] num[31,33]=1n ;[33,34] num[35,37]=1n %[38,39] num[40,42]=0n ;[42,43] num[44,46]=1n /[47,48] num[49,51]=2n ;[51,52] num[53,55]=1n %[56,57] num[58,60]=3n ;[60,61] num[62,64]=2n **[65,67] num[68,70]=3n ;[70,71] num[72,74]=1n /[75,76] ([77,78] num[78,80]=2n )[80,81] ;[81,82] num[83,85]=1n /[86,87] name[88,89] ;[89,90] num[91,93]=1n +/-[94,95] num[96,98]=2n }[99,100] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: FunctionDeclaration[0,100]
    id: Identifier[9,10] name="b"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,100]
      body[0]: ExpressionStatement[15,23]
        expression: BinaryExpression[15,22] operator="/"
          left: Literal[15,17] value=1n raw="1n"
          right: Literal[20,22] value=0n raw="0n"
      body[1]: ExpressionStatement[24,34]
        expression: BinaryExpression[24,33] operator="**"
          left: Literal[24,26] value=2n raw="2n"
          right: UnaryExpression[30,33] prefix operator="-"
            argument: Literal[31,33] value=1n raw="1n"
      body[2]: ExpressionStatement[35,43]
        expression: BinaryExpression[35,42] operator="%"
          left: Literal[35,37] value=1n raw="1n"
          right: Literal[40,42] value=0n raw="0n"
      body[3]: ExpressionStatement[44,52]
        expression: BinaryExpression[44,51] operator="/"
          left: Literal[44,46] value=1n raw="1n"
          right: Literal[49,51] value=2n raw="2n"
      body[4]: ExpressionStatement[53,61]
        expression: BinaryExpression[53,60] operator="%"
          left: Literal[53,55] value=1n raw="1n"
          right: Literal[58,60] value=3n raw="3n"
      body[5]: ExpressionStatement[62,71]
        expression: BinaryExpression[62,70] operator="**"
          left: Literal[62,64] value=2n raw="2n"
          right: Literal[68,70] value=3n raw="3n"
      body[6]: ExpressionStatement[72,82]
        expression: BinaryExpression[72,81] operator="/"
          left: Literal[72,74] value=1n raw="1n"
          right: Literal[78,80] value=2n raw="2n"
      body[7]: ExpressionStatement[83,90]
        expression: BinaryExpression[83,89] operator="/"
          left: Literal[83,85] value=1n raw="1n"
          right: Identifier[88,89] name="a"
      body[8]: ExpressionStatement[91,98]
        expression: BinaryExpression[91,98] operator="+"
          left: Literal[91,93] value=1n raw="1n"
          right: Literal[96,98] value=2n raw="2n"
```

## prints {"mode":"beautify"}: code

```
function b(a) {
  1n / 0n;
  2n ** -1n;
  1n % 0n;
  1n / 2n;
  1n % 3n;
  2n ** 3n;
  1n / 2n;
  1n / a;
  1n + 2n;
}
```

## prints {"mode":"minify"}: code

```
function b(a){1n/0n;2n**-1n;1n%0n;1n/2n;1n%3n;2n**3n;1n/2n;1n/a;1n+2n}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function b(n){1n/0n,2n**-1n,1n%0n,1n/n}
```

## prints {"mode":"copy"}: code

```
function b(a){ 1n / 0n; 2n ** -1n; 1n % 0n; 1n / 2n; 1n % 3n; 2n ** 3n; 1n / (2n); 1n / a; 1n + 2n }
```

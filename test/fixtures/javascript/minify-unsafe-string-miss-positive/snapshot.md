## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[25,31|26,30]="1234" .[31,32] name[32,33] +/-[34,35] num[36,37] ,[37,38] string[51,57|52,56]="1234" [[57,58] string[58,61|59,60]="a" ][61,62] +/-[63,64] num[65,66] ,[66,67] string[80,86|81,85]="1234" [[86,87] num[87,91] ][91,92] +/-[93,94] num[95,96] )[105,106] ;[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body: ExpressionStatement[0,107]
    expression: CallExpression[0,106]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: BinaryExpression[25,37] operator="+"
        left: MemberExpression[25,33]
          object: Literal[25,31] value="1234" raw="\"1234\""
          property: Identifier[32,33] name="a"
        right: Literal[36,37] value=1 raw="1"
      arguments[1]: BinaryExpression[51,66] operator="+"
        left: MemberExpression[51,62] computed
          object: Literal[51,57] value="1234" raw="\"1234\""
          property: Literal[58,61] value="a" raw="\"a\""
        right: Literal[65,66] value=1 raw="1"
      arguments[2]: BinaryExpression[80,96] operator="+"
        left: MemberExpression[80,92] computed
          object: Literal[80,86] value="1234" raw="\"1234\""
          property: Literal[87,91] value=3.14 raw="3.14"
        right: Literal[95,96] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log("1234".a + 1, "1234"["a"] + 1, "1234"[3.14] + 1);
```

## prints {"mode":"minify"}: code

```
console.log("1234".a+1,"1234"["a"]+1,"1234"[3.14]+1);
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"unsafe":true},"mangle":false}: code

```
console.log(NaN,NaN,NaN);
```

## prints {"mode":"copy"}: code

```
console.log(
            "1234".a + 1,
            "1234"["a"] + 1,
            "1234"[3.14] + 1
        );

```

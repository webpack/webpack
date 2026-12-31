## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] num[13,18]=171n ,[18,19] num[20,39]=18446744073709551615n ,[39,40] num[41,48]=15n ,[48,49] num[50,55]=15n ,[55,56] num[57,61]=10n ,[61,62] num[63,69]=171n ][69,70] .[70,71] name[71,75] ([75,76] )[76,77] )[77,78] ;[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body: ExpressionStatement[0,79]
    expression: CallExpression[0,78]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,77]
        callee: MemberExpression[12,75]
          object: ArrayExpression[12,70]
            elements[0]: Literal[13,18] value=171n raw="0xABn"
            elements[1]: Literal[20,39] value=18446744073709551615n raw="0XFFFFFFFFFFFFFFFFn"
            elements[2]: Literal[41,48] value=15n raw="0b1111n"
            elements[3]: Literal[50,55] value=15n raw="0O17n"
            elements[4]: Literal[57,61] value=10n raw="1_0n"
            elements[5]: Literal[63,69] value=171n raw="0xA_Bn"
          property: Identifier[71,75] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log([0xabn, 0xffffffffffffffffn, 0b1111n, 0o17n, 10n, 0xabn].join());
```

## prints {"mode":"minify"}: code

```
console.log([171n,0xffffffffffffffffn,15n,15n,10n,171n].join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log([171n,0xffffffffffffffffn,15n,15n,10n,171n].join());
```

## prints {"mode":"copy"}: code

```
console.log([0xABn, 0XFFFFFFFFFFFFFFFFn, 0b1111n, 0O17n, 1_0n, 0xA_Bn].join());

```

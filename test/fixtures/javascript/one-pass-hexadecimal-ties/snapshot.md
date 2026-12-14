## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] num[12,22]=4294967295 ,[22,23] num[24,34]=2147483648 ,[34,35] num[36,46]=1540483477 ,[46,47] num[48,52]=255 ,[52,53] num[54,58]=16 ,[58,59] num[60,68]=65536 )[68,69] ;[69,70] name[71,78] .[78,79] name[79,82] ([82,83] +/-[83,84] num[84,94]=4294967295 ,[94,95] num[96,107]=1540483477n ,[107,108] num[109,113]=255 +/-[114,115] num[116,117] )[117,118] ;[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body[0]: ExpressionStatement[0,70]
    expression: CallExpression[0,69]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: Literal[12,22] value=4294967295 raw="0xffffffff"
      arguments[1]: Literal[24,34] value=2147483648 raw="0x80000000"
      arguments[2]: Literal[36,46] value=1540483477 raw="0x5bd1e995"
      arguments[3]: Literal[48,52] value=255 raw="0xff"
      arguments[4]: Literal[54,58] value=16 raw="0x10"
      arguments[5]: Literal[60,68] value=65536 raw="0x1_0000"
  body[1]: ExpressionStatement[71,119]
    expression: CallExpression[71,118]
      callee: MemberExpression[71,82]
        object: Identifier[71,78] name="console"
        property: Identifier[79,82] name="log"
      arguments[0]: UnaryExpression[83,94] prefix operator="-"
        argument: Literal[84,94] value=4294967295 raw="0xffffffff"
      arguments[1]: Literal[96,107] value=1540483477n raw="0x5bd1e995n"
      arguments[2]: BinaryExpression[109,117] operator="+"
        left: Literal[109,113] value=255 raw="0xff"
        right: Literal[116,117] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(4294967295, 2147483648, 1540483477, 255, 16, 65536);
console.log(-4294967295, 0x5bd1e995n, 255 + 1);
```

## prints {"mode":"minify"}: code

```
console.log(0xffffffff,0x80000000,0x5bd1e995,255,16,65536);console.log(-0xffffffff,0x5bd1e995n,255+1);
```

## prints {"mode":"minify","ecma":2021,"compress":{},"mangle":false}: code

```
console.log(0xffffffff,0x80000000,0x5bd1e995,255,16,65536),console.log(-4294967295,0x5bd1e995n,256);
```

## prints {"mode":"minify","ecma":2021,"compress":{},"mangle":true}: code

```
console.log(0xffffffff,0x80000000,0x5bd1e995,255,16,65536),console.log(-4294967295,0x5bd1e995n,256);
```

## prints {"mode":"copy"}: code

```
console.log(0xffffffff, 0x80000000, 0x5bd1e995, 0xff, 0x10, 0x1_0000);
console.log(-0xffffffff, 0x5bd1e995n, 0xff + 1);

```

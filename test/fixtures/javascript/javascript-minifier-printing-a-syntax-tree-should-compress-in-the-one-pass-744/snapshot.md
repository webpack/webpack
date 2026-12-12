## tokenizes: tokens

```
name[0,6] ([6,7] string[7,13|8,12]="kDog" )[13,14] ;[14,15] name[16,17] =[18,19] [[20,21] name[21,27] ([27,28] string[28,31|29,30]="a" )[31,32] ,[32,33] name[34,40] ([40,41] name[41,42] )[42,43] ,[43,44] name[45,51] ([51,52] string[52,55|53,54]="a" ,[55,56] name[57,58] )[58,59] ,[59,60] name[61,67] ([67,68] )[68,69] ,[69,70] new[71,74] name[75,81] ([81,82] string[82,85|83,84]="a" )[85,86] ,[86,87] name[88,94] ?.[94,96] ([96,97] string[97,100|98,99]="a" )[100,101] ,[101,102] name[103,109] ([109,110] `[110,111] template[111,112] `[112,113] )[113,114] ,[114,115] name[116,122] ([122,123] num[123,124] )[124,125] ][125,126] ;[126,127] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,6] name="Symbol"
      arguments: Literal[7,13] value="kDog" raw="\"kDog\""
  body[1]: ExpressionStatement[16,127]
    expression: AssignmentExpression[16,126] operator="="
      left: Identifier[16,17] name="x"
      right: ArrayExpression[20,126]
        elements[0]: CallExpression[21,32]
          callee: Identifier[21,27] name="Symbol"
          arguments: Literal[28,31] value="a" raw="\"a\""
        elements[1]: CallExpression[34,43]
          callee: Identifier[34,40] name="Symbol"
          arguments: Identifier[41,42] name="a"
        elements[2]: CallExpression[45,59]
          callee: Identifier[45,51] name="Symbol"
          arguments[0]: Literal[52,55] value="a" raw="\"a\""
          arguments[1]: Identifier[57,58] name="b"
        elements[3]: CallExpression[61,69]
          callee: Identifier[61,67] name="Symbol"
        elements[4]: NewExpression[71,86]
          callee: Identifier[75,81] name="Symbol"
          arguments: Literal[82,85] value="a" raw="\"a\""
        elements[5]: ChainExpression[88,101]
          expression: CallExpression[88,101] optional
            callee: Identifier[88,94] name="Symbol"
            arguments: Literal[97,100] value="a" raw="\"a\""
        elements[6]: CallExpression[103,114]
          callee: Identifier[103,109] name="Symbol"
          arguments: TemplateLiteral[110,113]
            quasis: TemplateElement[111,112] value={"raw":"a","cooked":"a"} tail
        elements[7]: CallExpression[116,125]
          callee: Identifier[116,122] name="Symbol"
          arguments: Literal[123,124] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Symbol("kDog");
x =
  [
    Symbol("a"),
    Symbol(a),
    Symbol("a", b),
    Symbol(),
    new Symbol("a"),
    Symbol?.("a"),
    Symbol(`a`),
    Symbol(1)
  ];
```

## prints {"mode":"minify"}: code

```
Symbol("kDog");x=[Symbol("a"),Symbol(a),Symbol("a",b),Symbol(),new Symbol("a"),Symbol?.("a"),Symbol(`a`),Symbol(1)];
```

## prints {"mode":"minify","compress":{"toplevel":false,"unsafe":true,"unsafeSymbols":true},"mangle":{"toplevel":false}}: code

```
Symbol(),x=[Symbol(),Symbol(a),Symbol("a",b),Symbol(),new Symbol("a"),Symbol?.("a"),Symbol(`a`),Symbol(1)];
```

## prints {"mode":"minify","compress":{"toplevel":false,"unsafe":true,"unsafe_symbols":true},"mangle":{"toplevel":false}}: code

```
Symbol(),x=[Symbol(),Symbol(a),Symbol("a",b),Symbol(),new Symbol("a"),Symbol?.("a"),Symbol(`a`),Symbol(1)];
```

## prints {"mode":"minify","compress":{"toplevel":false,"unsafeSymbols":true},"mangle":{"toplevel":false}}: code

```
Symbol("kDog"),x=[Symbol("a"),Symbol(a),Symbol("a",b),Symbol(),new Symbol("a"),Symbol?.("a"),Symbol(`a`),Symbol(1)];
```

## prints {"mode":"copy"}: code

```
Symbol("kDog");
x = [Symbol("a"), Symbol(a), Symbol("a", b), Symbol(), new Symbol("a"), Symbol?.("a"), Symbol(`a`), Symbol(1)];

```

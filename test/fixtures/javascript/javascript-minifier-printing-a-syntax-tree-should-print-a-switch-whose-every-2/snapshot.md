## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,9] ([9,10] num[10,13] )[13,14] )[14,15] {[15,16] case[16,20] num[21,22] :[22,23] case[23,27] num[28,29] :[29,30] case[30,34] num[35,36] :[36,37] default[37,44] :[44,45] name[45,52] .[52,53] name[53,56] ([56,57] string[57,63|58,62]="PASS" )[63,64] }[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: SwitchStatement[0,65]
    discriminant: CallExpression[7,14]
      callee: Identifier[7,9] name="id"
      arguments: Literal[10,13] value=123 raw="123"
    cases[0]: SwitchCase[16,23]
      test: Literal[21,22] value=1 raw="1"
    cases[1]: SwitchCase[23,30]
      test: Literal[28,29] value=2 raw="2"
    cases[2]: SwitchCase[30,37]
      test: Literal[35,36] value=3 raw="3"
    cases[3]: SwitchCase[37,64]
      consequent: ExpressionStatement[45,64]
        expression: CallExpression[45,64]
          callee: MemberExpression[45,56]
            object: Identifier[45,52] name="console"
            property: Identifier[53,56] name="log"
          arguments: Literal[57,63] value="PASS" raw="\"PASS\""
```

## prints {"mode":"beautify"}: code

```
switch (id(123)) {
  case 1:
  case 2:
  case 3:
  default:
    console.log("PASS");
}
```

## prints {"mode":"minify"}: code

```
switch(id(123)){case 1:case 2:case 3:default:console.log("PASS")}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
id(123),console.log("PASS");
```

## prints {"mode":"copy"}: code

```
switch(id(123)){case 1:case 2:case 3:default:console.log("PASS")}
```

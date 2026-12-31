## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,10] ([10,11] num[11,12] )[12,13] )[13,14] {[15,16] case[17,21] num[22,23] :[23,24] name[25,32] .[32,33] name[33,36] ([36,37] string[37,43|38,42]="PASS" )[43,44] ;[44,45] case[46,50] num[51,52] :[52,53] string[54,70|55,69]="no side effect" }[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: SwitchStatement[0,72]
    discriminant: CallExpression[8,13]
      callee: Identifier[8,10] name="id"
      arguments: Literal[11,12] value=1 raw="1"
    cases[0]: SwitchCase[17,45]
      test: Literal[22,23] value=1 raw="1"
      consequent: ExpressionStatement[25,45]
        expression: CallExpression[25,44]
          callee: MemberExpression[25,36]
            object: Identifier[25,32] name="console"
            property: Identifier[33,36] name="log"
          arguments: Literal[37,43] value="PASS" raw="\"PASS\""
    cases[1]: SwitchCase[46,70]
      test: Literal[51,52] value=2 raw="2"
      consequent: ExpressionStatement[54,70]
        expression: Literal[54,70] value="no side effect" raw="\"no side effect\""
```

## prints {"mode":"beautify"}: code

```
switch (id(1)) {
  case 1:
    console.log("PASS");
  case 2:
    "no side effect";
}
```

## prints {"mode":"minify"}: code

```
switch(id(1)){case 1:console.log("PASS");case 2:"no side effect"}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
id(1)===1&&console.log("PASS");
```

## prints {"mode":"copy"}: code

```
switch (id(1)) { case 1: console.log("PASS"); case 2: "no side effect" }

```

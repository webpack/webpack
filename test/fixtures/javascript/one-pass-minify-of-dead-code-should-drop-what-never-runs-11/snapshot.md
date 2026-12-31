## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,10] ([10,11] num[11,14] )[14,15] )[15,16] {[17,18] case[19,23] num[24,25] :[25,26] string[27,43|28,42]="no side effect" ;[43,44] case[45,49] num[50,51] :[51,52] default[53,60] :[60,61] name[62,69] .[69,70] name[70,73] ([73,74] string[74,80|75,79]="PASS" )[80,81] ;[81,82] }[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: SwitchStatement[0,84]
    discriminant: CallExpression[8,15]
      callee: Identifier[8,10] name="id"
      arguments: Literal[11,14] value=123 raw="123"
    cases[0]: SwitchCase[19,44]
      test: Literal[24,25] value=1 raw="1"
      consequent: ExpressionStatement[27,44]
        expression: Literal[27,43] value="no side effect" raw="\"no side effect\""
    cases[1]: SwitchCase[45,52]
      test: Literal[50,51] value=1 raw="1"
    cases[2]: SwitchCase[53,82]
      consequent: ExpressionStatement[62,82]
        expression: CallExpression[62,81]
          callee: MemberExpression[62,73]
            object: Identifier[62,69] name="console"
            property: Identifier[70,73] name="log"
          arguments: Literal[74,80] value="PASS" raw="\"PASS\""
```

## prints {"mode":"beautify"}: code

```
switch (id(123)) {
  case 1:
    "no side effect";
  case 1:
  default:
    console.log("PASS");
}
```

## prints {"mode":"minify"}: code

```
switch(id(123)){case 1:"no side effect";case 1:default:console.log("PASS")}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
id(123),console.log("PASS");
```

## prints {"mode":"copy"}: code

```
switch (id(123)) { case 1: "no side effect"; case 1: default: console.log("PASS"); }

```

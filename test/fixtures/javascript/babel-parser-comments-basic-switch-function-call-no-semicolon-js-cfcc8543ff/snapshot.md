## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[10,11] case[14,18] num[19,20] :[20,21] name[26,33] .[33,34] name[34,37] ([37,38] string[38,41|39,40]="1" )[41,42] comment[47,57|49,57|47,49]// default[60,67] :[67,68] break[73,78] ;[78,79] }[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: SwitchStatement[0,81]
    discriminant: Identifier[7,8] name="x"
    cases[0]: SwitchCase[14,42]
      test: Literal[19,20] value=1 raw="1"
      consequent: ExpressionStatement[26,42]
        expression: CallExpression[26,42]
          callee: MemberExpression[26,37]
            object: Identifier[26,33] name="console"
            property: Identifier[34,37] name="log"
          arguments: Literal[38,41] value="1" raw="'1'"
    cases[1]: SwitchCase[60,79]
      consequent: BreakStatement[73,79]
```

## prints {"mode":"beautify"}: code

```
switch (x) {
  case 1:
    console.log("1");
  default:
    break;
}
```

## prints {"mode":"minify"}: code

```
switch(x){case 1:console.log("1");default:break}
```

## prints {"mode":"copy"}: code

```
switch(x) {
  case 1:
    console.log('1')
    // comment
  default:
    break;
}

```

## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,14] [[14,15] string[15,28|16,27]="constructor" ][28,29] ([29,30] )[30,31] {[31,32] }[32,33] name[33,39] name[40,43] [[43,44] string[44,57|45,56]="constructor" ][57,58] ([58,59] )[59,60] {[60,61] return[61,67] num[68,69] }[69,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: ClassDeclaration[0,71]
    id: Identifier[6,7] name="C"
    body: ClassBody[7,71]
      body[0]: MethodDefinition[8,33] computed static kind="method"
        key: Literal[15,28] value="constructor" raw="'constructor'"
        value: FunctionExpression[29,33]
          body: BlockStatement[31,33]
      body[1]: MethodDefinition[33,70] computed static kind="get"
        key: Literal[44,57] value="constructor" raw="'constructor'"
        value: FunctionExpression[58,70]
          body: BlockStatement[60,70]
            body: ReturnStatement[61,69]
              argument: Literal[68,69] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class C {
  static ["constructor"]() {}
  static get ["constructor"]() {
    return 1;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static["constructor"](){}static get["constructor"](){return 1}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
class C{static constructor(){}static get constructor(){return 1}}
```

## prints {"mode":"copy"}: code

```
class C{static['constructor'](){}static get['constructor'](){return 1}}
```

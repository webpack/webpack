## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] [[8,9] string[9,22|10,21]="constructor" ][22,23] ([23,24] )[24,25] {[25,26] }[26,27] name[27,33] [[33,34] string[34,47|35,46]="constructor" ][47,48] =[48,49] num[49,50] ;[50,51] name[51,54] [[54,55] string[55,68|56,67]="constructor" ][68,69] ([69,70] )[70,71] {[71,72] return[72,78] num[79,80] }[80,81] }[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: ClassDeclaration[0,82]
    id: Identifier[6,7] name="C"
    body: ClassBody[7,82]
      body[0]: MethodDefinition[8,27] computed kind="method"
        key: Literal[9,22] value="constructor" raw="'constructor'"
        value: FunctionExpression[23,27]
          body: BlockStatement[25,27]
      body[1]: PropertyDefinition[27,51] computed static
        key: Literal[34,47] value="constructor" raw="'constructor'"
        value: Literal[49,50] value=1 raw="1"
      body[2]: MethodDefinition[51,81] computed kind="get"
        key: Literal[55,68] value="constructor" raw="'constructor'"
        value: FunctionExpression[69,81]
          body: BlockStatement[71,81]
            body: ReturnStatement[72,80]
              argument: Literal[79,80] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class C {
  ["constructor"]() {}
  static ["constructor"]=1;
  get ["constructor"]() {
    return 1;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{["constructor"](){}static["constructor"]=1;get["constructor"](){return 1}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
class C{["constructor"](){}static["constructor"]=1;get["constructor"](){return 1}}
```

## prints {"mode":"copy"}: code

```
class C{['constructor'](){}static['constructor']=1;get['constructor'](){return 1}}
```

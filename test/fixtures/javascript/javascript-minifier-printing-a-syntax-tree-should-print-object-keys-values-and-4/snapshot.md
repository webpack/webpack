## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,23] ([23,24] {[24,25] [[25,26] num[26,27] +/-[27,28] num[28,29] ][29,30] :[30,31] num[31,32] ,[32,33] [[34,35] +/-[35,36] num[36,37] ][37,38] :[38,39] num[39,40] ,[40,41] [[42,43] name[43,44] ([44,45] )[45,46] ][46,47] :[47,48] num[48,49] }[49,50] )[50,51] .[51,52] name[52,56] ([56,57] )[57,58] )[58,59] ;[59,60] function[60,68] name[69,70] ([70,71] )[71,72] {[72,73] return[73,79] string[80,83|81,82]="q" }[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: ExpressionStatement[0,60]
    expression: CallExpression[0,59]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,58]
        callee: MemberExpression[12,56]
          object: CallExpression[12,51]
            callee: MemberExpression[12,23]
              object: Identifier[12,18] name="Object"
              property: Identifier[19,23] name="keys"
            arguments: ObjectExpression[24,50]
              properties[0]: Property[25,32] computed kind="init"
                key: BinaryExpression[26,29] operator="+"
                  left: Literal[26,27] value=1 raw="1"
                  right: Literal[28,29] value=1 raw="1"
                value: Literal[31,32] value=1 raw="1"
              properties[1]: Property[34,40] computed kind="init"
                key: UnaryExpression[35,37] prefix operator="-"
                  argument: Literal[36,37] value=1 raw="1"
                value: Literal[39,40] value=2 raw="2"
              properties[2]: Property[42,49] computed kind="init"
                key: CallExpression[43,46]
                  callee: Identifier[43,44] name="f"
                value: Literal[48,49] value=3 raw="3"
          property: Identifier[52,56] name="join"
  body[1]: FunctionDeclaration[60,84]
    id: Identifier[69,70] name="f"
    body: BlockStatement[72,84]
      body: ReturnStatement[73,83]
        argument: Literal[80,83] value="q" raw="'q'"
```

## prints {"mode":"beautify"}: code

```
console.log(Object.keys({ [1 + 1]: 1, [-1]: 2, [f()]: 3 }).join());
function f() {
  return "q";
}
```

## prints {"mode":"minify"}: code

```
console.log(Object.keys({[1+1]:1,[-1]:2,[f()]:3}).join());function f(){return"q"}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(Object.keys({2:1,"-1":2,[f()]:3}).join());function f(){return"q"}
```

## prints {"mode":"copy"}: code

```
console.log(Object.keys({[1+1]:1, [-1]:2, [f()]:3}).join());function f(){return 'q'}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(Object.keys({2:1,"-1":2,[f()]:3}).join());function f(){return"q"}
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
console.log(Object.keys({2:1,"-1":2,[f()]:3}).join());function f(){return"q"}
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] ([19,20] name[20,21] =>[21,23] name[23,24] )[24,25] ([25,26] [[26,27] num[27,28] ,[28,29] ,[29,30] +/-[30,31] num[31,32] ,[32,33] string[33,36|34,35]="s" ,[36,37] {[37,38] name[38,39] :[39,40] !/~[40,41] num[41,42] }[42,43] ][43,44] )[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,46]
      body: ReturnStatement[13,45]
        argument: CallExpression[19,45]
          callee: ArrowFunctionExpression[20,24] expression
            params: Identifier[20,21] name="o"
            body: Identifier[23,24] name="o"
          arguments: ArrayExpression[26,44]
            elements[0]: Literal[27,28] value=1 raw="1"
            elements[1]: null
            elements[2]: UnaryExpression[30,32] prefix operator="-"
              argument: Literal[31,32] value=1 raw="1"
            elements[3]: Literal[33,36] value="s" raw="\"s\""
            elements[4]: ObjectExpression[37,43]
              properties: Property[38,42] kind="init"
                key: Identifier[38,39] name="b"
                value: UnaryExpression[40,42] prefix operator="!"
                  argument: Literal[41,42] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return ((o) => o)([1, , -1, "s", { b: !0 }]);
}
```

## prints {"mode":"minify"}: code

```
function f(){return(o=>o)([1,,-1,"s",{b:!0}])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return[1,,-1,"s",{b:!0}]}
```

## prints {"mode":"copy"}: code

```
function f(){return(o=>o)([1,,-1,"s",{b:!0}])}
```

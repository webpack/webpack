## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[20,25] name[26,48] =[49,50] {[51,52] name[57,60] :[60,61] string[71,78|72,77]="value" ,[78,79] name[84,94] :[94,95] string[98,113|99,112]="another value" ,[113,114] name[119,130] :[130,131] num[133,134] ,[134,135] name[140,152] :[152,153] num[154,155] }[158,159] ;[159,160] }[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body: FunctionDeclaration[0,162]
    id: Identifier[9,13] name="ugly"
    body: BlockStatement[16,162]
      body: VariableDeclaration[20,160] kind="const"
        declarations: VariableDeclarator[26,159]
          id: Identifier[26,48] name="dictWithSeveralEntries"
          init: ObjectExpression[51,159]
            properties[0]: Property[57,78] kind="init"
              key: Identifier[57,60] name="key"
              value: Literal[71,78] value="value" raw="\"value\""
            properties[1]: Property[84,113] kind="init"
              key: Identifier[84,94] name="anotherKey"
              value: Literal[98,113] value="another value" raw="\"another value\""
            properties[2]: Property[119,134] kind="init"
              key: Identifier[119,130] name="firstNumber"
              value: Literal[133,134] value=1 raw="1"
            properties[3]: Property[140,155] kind="init"
              key: Identifier[140,152] name="secondNumber"
              value: Literal[154,155] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function ugly() {
  const dictWithSeveralEntries =
    {
      key: "value",
      anotherKey: "another value",
      firstNumber: 1,
      secondNumber: 2
    };
}
```

## prints {"mode":"minify"}: code

```
function ugly(){const dictWithSeveralEntries={key:"value",anotherKey:"another value",firstNumber:1,secondNumber:2}}
```

## prints {"mode":"copy"}: code

```
function ugly() {
  const dictWithSeveralEntries = {
    key:          "value",
    anotherKey:   "another value",
    firstNumber:  1,
    secondNumber: 2
  };
}

```

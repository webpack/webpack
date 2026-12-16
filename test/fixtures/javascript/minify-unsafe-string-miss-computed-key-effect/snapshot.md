## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] {[8,9] name[9,17] ([17,18] )[18,19] {[19,20] name[20,27] .[27,28] name[28,31] ([31,32] string[32,37|33,36]="key" )[37,38] ;[38,39] return[39,45] string[46,49|47,48]="a" }[49,50] }[50,51] ;[51,52] name[52,59] .[59,60] name[60,63] ([63,64] string[64,70|65,69]="1234" [[70,71] name[71,74] ][74,75] +/-[75,76] num[76,77] )[77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: VariableDeclaration[0,52] kind="var"
    declarations: VariableDeclarator[4,51]
      id: Identifier[4,7] name="key"
      init: ObjectExpression[8,51]
        properties: Property[9,50] method kind="init"
          key: Identifier[9,17] name="toString"
          value: FunctionExpression[17,50]
            body: BlockStatement[19,50]
              body[0]: ExpressionStatement[20,39]
                expression: CallExpression[20,38]
                  callee: MemberExpression[20,31]
                    object: Identifier[20,27] name="console"
                    property: Identifier[28,31] name="log"
                  arguments: Literal[32,37] value="key" raw="\"key\""
              body[1]: ReturnStatement[39,49]
                argument: Literal[46,49] value="a" raw="\"a\""
  body[1]: ExpressionStatement[52,78]
    expression: CallExpression[52,78]
      callee: MemberExpression[52,63]
        object: Identifier[52,59] name="console"
        property: Identifier[60,63] name="log"
      arguments: BinaryExpression[64,77] operator="+"
        left: MemberExpression[64,75] computed
          object: Literal[64,70] value="1234" raw="\"1234\""
          property: Identifier[71,74] name="key"
        right: Literal[76,77] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var key =
  {
    toString() {
      console.log("key");
      return "a";
    }
  };
console.log("1234"[key] + 1);
```

## prints {"mode":"minify"}: code

```
var key={toString(){console.log("key");return"a"}};console.log("1234"[key]+1);
```

## prints {"mode":"minify","module":false,"ecma":2022,"mangle":false,"compress":{"defaults":false,"evaluate":true,"unsafe":true}}: code

```
var key={toString:()=>(console.log(`key`),`a`)};console.log(`1234`[key]+1);
```

## prints {"mode":"copy"}: code

```
var key={toString(){console.log("key");return "a"}};console.log("1234"[key]+1)

```

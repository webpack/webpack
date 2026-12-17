## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,28] .[28,29] name[29,38] ,[38,39] string[39,42|40,41]="a" ,[42,43] {[43,44] name[44,47] ([47,48] )[48,49] {[49,50] name[50,57] .[57,58] name[58,61] ([61,62] string[62,67|63,66]="get" )[67,68] ;[68,69] return[69,75] num[76,77] }[77,78] }[78,79] )[79,80] ;[80,81] name[81,88] .[88,89] name[89,92] ([92,93] string[93,99|94,98]="1234" .[99,100] name[100,101] +/-[101,102] num[102,103] )[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,81]
    expression: CallExpression[0,80]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,38]
        object: Identifier[22,28] name="String"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Literal[39,42] value="a" raw="\"a\""
      arguments[2]: ObjectExpression[43,79]
        properties: Property[44,78] method kind="init"
          key: Identifier[44,47] name="get"
          value: FunctionExpression[47,78]
            body: BlockStatement[49,78]
              body[0]: ExpressionStatement[50,69]
                expression: CallExpression[50,68]
                  callee: MemberExpression[50,61]
                    object: Identifier[50,57] name="console"
                    property: Identifier[58,61] name="log"
                  arguments: Literal[62,67] value="get" raw="\"get\""
              body[1]: ReturnStatement[69,77]
                argument: Literal[76,77] value=3 raw="3"
  body[1]: ExpressionStatement[81,104]
    expression: CallExpression[81,104]
      callee: MemberExpression[81,92]
        object: Identifier[81,88] name="console"
        property: Identifier[89,92] name="log"
      arguments: BinaryExpression[93,103] operator="+"
        left: MemberExpression[93,101]
          object: Literal[93,99] value="1234" raw="\"1234\""
          property: Identifier[100,101] name="a"
        right: Literal[102,103] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  String.prototype,
  "a",
  {
    get() {
      console.log("get");
      return 3;
    },
  }
);
console.log("1234".a + 1);
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(String.prototype,"a",{get(){console.log("get");return 3}});console.log("1234".a+1);
```

## prints {"mode":"minify","module":false,"ecma":2022,"mangle":false,"compress":{"defaults":false,"evaluate":true,"unsafe":true}}: code

```
Object.defineProperty(String.prototype,"a",{get:()=>(console.log(`get`),3)});console.log(`1234`.a+1);
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(String.prototype,"a",{get(){console.log("get");return 3}});console.log("1234".a+1)

```

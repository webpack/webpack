## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,28] .[28,29] name[29,38] ,[38,39] string[40,48|41,47]="source" ,[48,49] {[50,51] name[52,57] :[57,58] string[59,68|60,67]="changed" }[69,70] )[70,71] ;[71,72] name[73,80] .[80,81] name[81,84] ([84,85] regexp[85,88|86,87]=/x/ .[88,89] name[89,95] ,[95,96] {[97,98] name[99,100] :[100,101] regexp[102,105|103,104]=/y/ }[106,107] .[107,108] name[108,109] .[109,110] name[110,116] )[116,117] ;[117,118] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: ExpressionStatement[0,72]
    expression: CallExpression[0,71]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,38]
        object: Identifier[22,28] name="RegExp"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Literal[40,48] value="source" raw="\"source\""
      arguments[2]: ObjectExpression[50,70]
        properties: Property[52,68] kind="init"
          key: Identifier[52,57] name="value"
          value: Literal[59,68] value="changed" raw="\"changed\""
  body[1]: ExpressionStatement[73,118]
    expression: CallExpression[73,117]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments[0]: MemberExpression[85,95]
        object: Literal[85,88] raw="/x/"
        property: Identifier[89,95] name="source"
      arguments[1]: MemberExpression[97,116]
        object: MemberExpression[97,109]
          object: ObjectExpression[97,107]
            properties: Property[99,105] kind="init"
              key: Identifier[99,100] name="a"
              value: Literal[102,105] raw="/y/"
          property: Identifier[108,109] name="a"
        property: Identifier[110,116] name="source"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(RegExp.prototype, "source", { value: "changed" });
console.log(/x/.source, { a: /y/ }.a.source);
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(RegExp.prototype,"source",{value:"changed"});console.log(/x/.source,{a:/y/}.a.source);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.defineProperty(RegExp.prototype,"source",{value:"changed"}),console.log(/x/.source,/y/.source);
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(RegExp.prototype, "source", { value: "changed" });
console.log(/x/.source, { a: /y/ }.a.source);

```

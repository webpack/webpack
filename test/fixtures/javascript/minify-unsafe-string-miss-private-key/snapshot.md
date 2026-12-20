## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] privateId[8,10|9,10]="a" ;[10,11] name[11,17] name[18,21] ([21,22] )[22,23] {[23,24] try[24,27] {[27,28] return[28,34] string[35,40|36,39]="abc" .[40,41] privateId[41,43|42,43]="a" }[43,44] catch[44,49] ([49,50] name[50,51] )[51,52] {[52,53] return[53,59] name[60,61] .[61,62] name[62,66] }[66,67] }[67,68] }[68,69] name[69,76] .[76,77] name[77,80] ([80,81] name[81,82] .[82,83] name[83,86] ([86,87] )[87,88] )[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ClassDeclaration[0,69]
    id: Identifier[6,7] name="C"
    body: ClassBody[7,69]
      body[0]: PropertyDefinition[8,11]
        key: PrivateIdentifier[8,10] name="a"
      body[1]: MethodDefinition[11,68] static kind="method"
        key: Identifier[18,21] name="run"
        value: FunctionExpression[21,68]
          body: BlockStatement[23,68]
            body: TryStatement[24,67]
              block: BlockStatement[27,44]
                body: ReturnStatement[28,43]
                  argument: MemberExpression[35,43]
                    object: Literal[35,40] value="abc" raw="\"abc\""
                    property: PrivateIdentifier[41,43] name="a"
              handler: CatchClause[44,67]
                param: Identifier[50,51] name="e"
                body: BlockStatement[52,67]
                  body: ReturnStatement[53,66]
                    argument: MemberExpression[60,66]
                      object: Identifier[60,61] name="e"
                      property: Identifier[62,66] name="name"
  body[1]: ExpressionStatement[69,89]
    expression: CallExpression[69,89]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments: CallExpression[81,88]
        callee: MemberExpression[81,86]
          object: Identifier[81,82] name="C"
          property: Identifier[83,86] name="run"
```

## prints {"mode":"beautify"}: code

```
class C {
  #a;
  static run() {
    try {
      return "abc".#a;
    } catch (e) {
      return e.name;
    }
  }
}
console.log(C.run());
```

## prints {"mode":"minify"}: code

```
class C{#a;static run(){try{return"abc".#a}catch(e){return e.name}}}console.log(C.run());
```

## prints {"mode":"minify","module":false,"ecma":2022,"mangle":false,"compress":{"defaults":false,"evaluate":true,"unsafe":true}}: code

```
class C{#a;static run(){try{return`abc`.#a}catch(e){return e.name}}}console.log(C.run());
```

## prints {"mode":"copy"}: code

```
class C{#a;static run(){try{return "abc".#a}catch(e){return e.name}}}console.log(C.run())

```

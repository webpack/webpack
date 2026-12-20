## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] privateId[8,10|9,10]="x" ;[10,11] name[11,17] name[18,19] ([19,20] )[20,21] {[21,22] try[22,25] {[25,26] return[26,32] ([32,33] {[33,34] name[34,35] :[35,36] num[36,37] }[37,38] )[38,39] .[39,40] privateId[40,42|41,42]="x" }[42,43] catch[43,48] ([48,49] name[49,50] )[50,51] {[51,52] return[52,58] name[59,60] .[60,61] name[61,72] .[72,73] name[73,77] }[77,78] }[78,79] }[79,80] name[80,87] .[87,88] name[88,91] ([91,92] name[92,93] .[93,94] name[94,95] ([95,96] )[96,97] )[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: ClassDeclaration[0,80]
    id: Identifier[6,7] name="C"
    body: ClassBody[7,80]
      body[0]: PropertyDefinition[8,11]
        key: PrivateIdentifier[8,10] name="x"
      body[1]: MethodDefinition[11,79] static kind="method"
        key: Identifier[18,19] name="t"
        value: FunctionExpression[19,79]
          body: BlockStatement[21,79]
            body: TryStatement[22,78]
              block: BlockStatement[25,43]
                body: ReturnStatement[26,42]
                  argument: MemberExpression[32,42]
                    object: ObjectExpression[33,38]
                      properties: Property[34,37] kind="init"
                        key: Identifier[34,35] name="x"
                        value: Literal[36,37] value=1 raw="1"
                    property: PrivateIdentifier[40,42] name="x"
              handler: CatchClause[43,78]
                param: Identifier[49,50] name="e"
                body: BlockStatement[51,78]
                  body: ReturnStatement[52,77]
                    argument: MemberExpression[59,77]
                      object: MemberExpression[59,72]
                        object: Identifier[59,60] name="e"
                        property: Identifier[61,72] name="constructor"
                      property: Identifier[73,77] name="name"
  body[1]: ExpressionStatement[80,98]
    expression: CallExpression[80,98]
      callee: MemberExpression[80,91]
        object: Identifier[80,87] name="console"
        property: Identifier[88,91] name="log"
      arguments: CallExpression[92,97]
        callee: MemberExpression[92,95]
          object: Identifier[92,93] name="C"
          property: Identifier[94,95] name="t"
```

## prints {"mode":"beautify"}: code

```
class C {
  #x;
  static t() {
    try {
      return { x: 1 }.#x;
    } catch (e) {
      return e.constructor.name;
    }
  }
}
console.log(C.t());
```

## prints {"mode":"minify"}: code

```
class C{#x;static t(){try{return{x:1}.#x}catch(e){return e.constructor.name}}}console.log(C.t());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class C{#x;static t(){try{return{x:1}.#x}catch(e){return e.constructor.name}}}console.log(C.t());
```

## prints {"mode":"copy"}: code

```
class C{#x;static t(){try{return({x:1}).#x}catch(e){return e.constructor.name}}}console.log(C.t())
```

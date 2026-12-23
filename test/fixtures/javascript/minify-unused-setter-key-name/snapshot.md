## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] }[11,12] ;[12,13] name[14,15] .[15,16] name[16,25] =[26,27] {[28,29] name[30,33] name[34,35] ([35,36] name[36,37] )[37,38] {[39,40] name[41,48] .[48,49] name[49,52] ([52,53] string[53,61|54,60]="setter" )[61,62] ;[62,63] }[64,65] }[66,67] ;[67,68] name[69,70] .[70,71] name[71,72] =[73,74] num[75,76] ;[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,12]
      id: Identifier[6,7] name="a"
      init: ObjectExpression[10,12]
  body[1]: ExpressionStatement[14,68]
    expression: AssignmentExpression[14,67] operator="="
      left: MemberExpression[14,25]
        object: Identifier[14,15] name="a"
        property: Identifier[16,25] name="__proto__"
      right: ObjectExpression[28,67]
        properties: Property[30,65] kind="set"
          key: Identifier[34,35] name="a"
          value: FunctionExpression[35,65]
            params: Identifier[36,37] name="v"
            body: BlockStatement[39,65]
              body: ExpressionStatement[41,63]
                expression: CallExpression[41,62]
                  callee: MemberExpression[41,52]
                    object: Identifier[41,48] name="console"
                    property: Identifier[49,52] name="log"
                  arguments: Literal[53,61] value="setter" raw="'setter'"
  body[2]: ExpressionStatement[69,77]
    expression: AssignmentExpression[69,76] operator="="
      left: MemberExpression[69,72]
        object: Identifier[69,70] name="a"
        property: Identifier[71,72] name="a"
      right: Literal[75,76] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const a = {};
a.__proto__ = {
  set a(v) {
    console.log("setter");
  },
};
a.a = 1;
```

## prints {"mode":"minify"}: code

```
const a={};a.__proto__={set a(v){console.log("setter")}};a.a=1;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
const a={};a.__proto__={set a(a){console.log(`setter`)}},a.a=1;
```

## prints {"mode":"copy"}: code

```
const a = {}; a.__proto__ = { set a(v) { console.log('setter'); } }; a.a = 1;

```

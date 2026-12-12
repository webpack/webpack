## tokenizes: tokens

```
comment[0,72|2,72|0,2]// export[73,79] const[80,85] name[86,91] =[92,93] num[94,95] ;[95,96] const[97,102] name[103,104] =[105,106] {[107,108] name[109,110] :[110,111] function[112,120] ([121,122] )[122,123] {[124,125] return[126,132] function[133,141] name[142,147] ([147,148] )[148,149] {[150,151] return[152,158] name[159,164] ;[164,165] }[166,167] ;[167,168] }[169,170] }[171,172] ;[172,173] export[174,180] default[181,188] name[189,190] .[190,191] name[191,192] ([192,193] )[193,194] ;[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="module"
  body[0]: ExportNamedDeclaration[73,96]
    declaration: VariableDeclaration[80,96] kind="const"
      declarations: VariableDeclarator[86,95]
        id: Identifier[86,91] name="saved"
        init: Literal[94,95] value=1 raw="1"
  body[1]: VariableDeclaration[97,173] kind="const"
    declarations: VariableDeclarator[103,172]
      id: Identifier[103,104] name="o"
      init: ObjectExpression[107,172]
        properties: Property[109,170] kind="init"
          key: Identifier[109,110] name="p"
          value: FunctionExpression[112,170]
            body: BlockStatement[124,170]
              body: ReturnStatement[126,168]
                argument: FunctionExpression[133,167]
                  id: Identifier[142,147] name="saved"
                  body: BlockStatement[150,167]
                    body: ReturnStatement[152,165]
                      argument: Identifier[159,164] name="saved"
  body[2]: ExportDefaultDeclaration[174,195]
    declaration: CallExpression[189,194]
      callee: MemberExpression[189,192]
        object: Identifier[189,190] name="o"
        property: Identifier[191,192] name="p"
```

## prints {"mode":"beautify"}: code

```
export const saved = 1;
const o =
  {
    p: function() {
      return function saved() {
        return saved;
      };
    }
  };
export default o.p();
```

## prints {"mode":"minify"}: code

```
export const saved=1;const o={p:function(){return function saved(){return saved}}};export default o.p();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
export const saved=1;export default(function saved(){return saved});
```

## prints {"mode":"copy"}: code

```
// A named function a default-exported call returns stays an expression.
export const saved = 1;
const o = { p: function () { return function saved() { return saved; }; } };
export default o.p();

```

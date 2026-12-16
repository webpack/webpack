## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[16,17] name[17,20] name[21,22] ;[22,23] name[23,30] .[30,31] name[31,34] ([34,35] ([35,36] name[36,37] =[37,38] name[38,39] .[39,40] name[40,43] )[43,44] ==/!=/===/!==[44,46] null[46,50] ||[50,52] name[52,53] .[53,54] name[54,57] ([57,58] )[58,59] ?[59,60] string[60,65|61,64]="yes" :[65,66] string[66,70|67,69]="no" )[70,71] }[71,72] name[72,76] ([76,77] {[77,78] name[78,81] :[81,82] null[82,86] }[86,87] )[87,88] ;[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: FunctionDeclaration[0,72]
    id: Identifier[9,13] name="test"
    params: Identifier[14,15] name="o"
    body: BlockStatement[16,72]
      body[0]: VariableDeclaration[17,23] kind="let"
        declarations: VariableDeclarator[21,22]
          id: Identifier[21,22] name="t"
      body[1]: ExpressionStatement[23,71]
        expression: CallExpression[23,71]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: ConditionalExpression[35,70]
            test: LogicalExpression[35,59] operator="||"
              left: BinaryExpression[35,50] operator="=="
                left: AssignmentExpression[36,43] operator="="
                  left: Identifier[36,37] name="t"
                  right: MemberExpression[38,43]
                    object: Identifier[38,39] name="o"
                    property: Identifier[40,43] name="ref"
                right: Literal[46,50] raw="null"
              right: CallExpression[52,59]
                callee: MemberExpression[52,57]
                  object: Identifier[52,53] name="t"
                  property: Identifier[54,57] name="run"
            consequent: Literal[60,65] value="yes" raw="\"yes\""
            alternate: Literal[66,70] value="no" raw="\"no\""
  body[1]: ExpressionStatement[72,89]
    expression: CallExpression[72,88]
      callee: Identifier[72,76] name="test"
      arguments: ObjectExpression[77,87]
        properties: Property[78,86] kind="init"
          key: Identifier[78,81] name="ref"
          value: Literal[82,86] raw="null"
```

## prints {"mode":"beautify"}: code

```
function test(o) {
  let t;
  console.log((t = o.ref) == null || t.run() ? "yes" : "no");
}
test({ ref: null });
```

## prints {"mode":"minify"}: code

```
function test(o){let t;console.log((t=o.ref)==null||t.run()?"yes":"no")}test({ref:null});
```

## prints {"ecma":2020,"compress":{"ecma":2020},"mangle":false,"module":false,"mode":"minify"}: code

```
function test(o){let t;console.log((t=o.ref)==null||t.run()?`yes`:`no`)}test({ref:null});
```

## prints {"mode":"copy"}: code

```
function test(o){let t;console.log((t=o.ref)==null||t.run()?"yes":"no")}test({ref:null});

```

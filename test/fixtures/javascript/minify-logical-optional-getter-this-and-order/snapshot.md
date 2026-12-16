## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] {[6,7] name[7,10] name[11,14] ([14,15] )[15,16] {[16,17] name[17,24] .[24,25] name[25,28] ([28,29] string[29,34|30,33]="get" ,[34,35] this[35,39] ==/!=/===/!==[39,42] name[42,43] )[43,44] ;[44,45] return[45,51] {[51,52] name[52,55] ([55,56] )[56,57] {[57,58] name[58,65] .[65,66] name[66,69] ([69,70] string[70,75|71,74]="run" ,[75,76] this[76,80] ==/!=/===/!==[80,83] name[83,84] )[84,85] }[85,86] }[86,87] }[87,88] }[88,89] ;[89,90] function[90,98] name[99,103] ([103,104] name[104,105] )[105,106] {[106,107] name[107,110] name[111,112] ;[112,113] num[113,114] ||[114,116] ([116,117] name[117,118] =[118,119] name[119,120] .[120,121] name[121,124] )[124,125] ==/!=/===/!==[125,127] null[127,131] &&[131,133] name[133,134] .[134,135] name[135,138] ([138,139] )[139,140] ||[140,142] name[142,149] .[149,150] name[150,153] ([153,154] string[154,164|155,163]="fallback" )[164,165] }[165,166] name[166,170] ([170,171] name[171,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: VariableDeclaration[0,90] kind="let"
    declarations: VariableDeclarator[4,89]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,89]
        properties: Property[7,88] kind="get"
          key: Identifier[11,14] name="ref"
          value: FunctionExpression[14,88]
            body: BlockStatement[16,88]
              body[0]: ExpressionStatement[17,45]
                expression: CallExpression[17,44]
                  callee: MemberExpression[17,28]
                    object: Identifier[17,24] name="console"
                    property: Identifier[25,28] name="log"
                  arguments[0]: Literal[29,34] value="get" raw="'get'"
                  arguments[1]: BinaryExpression[35,43] operator="==="
                    left: ThisExpression[35,39]
                    right: Identifier[42,43] name="o"
              body[1]: ReturnStatement[45,87]
                argument: ObjectExpression[51,87]
                  properties: Property[52,86] method kind="init"
                    key: Identifier[52,55] name="run"
                    value: FunctionExpression[55,86]
                      body: BlockStatement[57,86]
                        body: ExpressionStatement[58,85]
                          expression: CallExpression[58,85]
                            callee: MemberExpression[58,69]
                              object: Identifier[58,65] name="console"
                              property: Identifier[66,69] name="log"
                            arguments[0]: Literal[70,75] value="run" raw="'run'"
                            arguments[1]: BinaryExpression[76,84] operator="==="
                              left: ThisExpression[76,80]
                              right: Identifier[83,84] name="o"
  body[1]: FunctionDeclaration[90,166]
    id: Identifier[99,103] name="test"
    params: Identifier[104,105] name="o"
    body: BlockStatement[106,166]
      body[0]: VariableDeclaration[107,113] kind="let"
        declarations: VariableDeclarator[111,112]
          id: Identifier[111,112] name="t"
      body[1]: ExpressionStatement[113,165]
        expression: LogicalExpression[113,165] operator="||"
          left: LogicalExpression[113,140] operator="||"
            left: Literal[113,114] value=0 raw="0"
            right: LogicalExpression[116,140] operator="&&"
              left: BinaryExpression[116,131] operator="!="
                left: AssignmentExpression[117,124] operator="="
                  left: Identifier[117,118] name="t"
                  right: MemberExpression[119,124]
                    object: Identifier[119,120] name="o"
                    property: Identifier[121,124] name="ref"
                right: Literal[127,131] raw="null"
              right: CallExpression[133,140]
                callee: MemberExpression[133,138]
                  object: Identifier[133,134] name="t"
                  property: Identifier[135,138] name="run"
          right: CallExpression[142,165]
            callee: MemberExpression[142,153]
              object: Identifier[142,149] name="console"
              property: Identifier[150,153] name="log"
            arguments: Literal[154,164] value="fallback" raw="'fallback'"
  body[2]: ExpressionStatement[166,174]
    expression: CallExpression[166,173]
      callee: Identifier[166,170] name="test"
      arguments: Identifier[171,172] name="o"
```

## prints {"mode":"beautify"}: code

```
let o =
  {
    get ref() {
      console.log("get", this === o);
      return {
        run() {
          console.log("run", this === o);
        }
      };
    }
  };
function test(o) {
  let t;
  0 || (t = o.ref) != null && t.run() || console.log("fallback");
}
test(o);
```

## prints {"mode":"minify"}: code

```
let o={get ref(){console.log("get",this===o);return{run(){console.log("run",this===o)}}}};function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log("fallback")}test(o);
```

## prints {"ecma":2020,"compress":{"ecma":2020},"mangle":false,"module":false,"mode":"minify"}: code

```
let o={get ref(){console.log(`get`,this===o);return{run(){console.log(`run`,this===o)}}}};function test(o){o.ref?.run()||console.log(`fallback`)}test(o);
```

## prints {"mode":"copy"}: code

```
let o={get ref(){console.log('get',this===o);return{run(){console.log('run',this===o)}}}};function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log('fallback')}test(o);

```

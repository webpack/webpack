## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] {[6,7] name[7,10] name[11,14] ([14,15] )[15,16] {[16,17] name[17,24] .[24,25] name[25,28] ([28,29] string[29,34|30,33]="get" )[34,35] ;[35,36] throw[36,41] name[42,47] ([47,48] string[48,54|49,53]="boom" )[54,55] }[55,56] }[56,57] ;[57,58] function[58,66] name[67,71] ([71,72] name[72,73] )[73,74] {[74,75] name[75,78] name[79,80] ;[80,81] num[81,82] ||[82,84] ([84,85] name[85,86] =[86,87] name[87,88] .[88,89] name[89,92] )[92,93] ==/!=/===/!==[93,95] null[95,99] &&[99,101] name[101,102] .[102,103] name[103,106] ([106,107] )[107,108] ||[108,110] name[110,117] .[117,118] name[118,121] ([121,122] string[122,132|123,131]="fallback" )[132,133] }[133,134] try[134,137] {[137,138] name[138,142] ([142,143] name[143,144] )[144,145] }[145,146] catch[146,151] ([151,152] name[152,153] )[153,154] {[154,155] name[155,162] .[162,163] name[163,166] ([166,167] name[167,168] .[168,169] name[169,173] ,[173,174] name[174,175] .[175,176] name[176,183] )[183,184] }[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: VariableDeclaration[0,58] kind="let"
    declarations: VariableDeclarator[4,57]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,57]
        properties: Property[7,56] kind="get"
          key: Identifier[11,14] name="ref"
          value: FunctionExpression[14,56]
            body: BlockStatement[16,56]
              body[0]: ExpressionStatement[17,36]
                expression: CallExpression[17,35]
                  callee: MemberExpression[17,28]
                    object: Identifier[17,24] name="console"
                    property: Identifier[25,28] name="log"
                  arguments: Literal[29,34] value="get" raw="'get'"
              body[1]: ThrowStatement[36,55]
                argument: CallExpression[42,55]
                  callee: Identifier[42,47] name="Error"
                  arguments: Literal[48,54] value="boom" raw="'boom'"
  body[1]: FunctionDeclaration[58,134]
    id: Identifier[67,71] name="test"
    params: Identifier[72,73] name="o"
    body: BlockStatement[74,134]
      body[0]: VariableDeclaration[75,81] kind="let"
        declarations: VariableDeclarator[79,80]
          id: Identifier[79,80] name="t"
      body[1]: ExpressionStatement[81,133]
        expression: LogicalExpression[81,133] operator="||"
          left: LogicalExpression[81,108] operator="||"
            left: Literal[81,82] value=0 raw="0"
            right: LogicalExpression[84,108] operator="&&"
              left: BinaryExpression[84,99] operator="!="
                left: AssignmentExpression[85,92] operator="="
                  left: Identifier[85,86] name="t"
                  right: MemberExpression[87,92]
                    object: Identifier[87,88] name="o"
                    property: Identifier[89,92] name="ref"
                right: Literal[95,99] raw="null"
              right: CallExpression[101,108]
                callee: MemberExpression[101,106]
                  object: Identifier[101,102] name="t"
                  property: Identifier[103,106] name="run"
          right: CallExpression[110,133]
            callee: MemberExpression[110,121]
              object: Identifier[110,117] name="console"
              property: Identifier[118,121] name="log"
            arguments: Literal[122,132] value="fallback" raw="'fallback'"
  body[2]: TryStatement[134,185]
    block: BlockStatement[137,146]
      body: ExpressionStatement[138,145]
        expression: CallExpression[138,145]
          callee: Identifier[138,142] name="test"
          arguments: Identifier[143,144] name="o"
    handler: CatchClause[146,185]
      param: Identifier[152,153] name="e"
      body: BlockStatement[154,185]
        body: ExpressionStatement[155,184]
          expression: CallExpression[155,184]
            callee: MemberExpression[155,166]
              object: Identifier[155,162] name="console"
              property: Identifier[163,166] name="log"
            arguments[0]: MemberExpression[167,173]
              object: Identifier[167,168] name="e"
              property: Identifier[169,173] name="name"
            arguments[1]: MemberExpression[174,183]
              object: Identifier[174,175] name="e"
              property: Identifier[176,183] name="message"
```

## prints {"mode":"beautify"}: code

```
let o =
  {
    get ref() {
      console.log("get");
      throw Error("boom");
    }
  };
function test(o) {
  let t;
  0 || (t = o.ref) != null && t.run() || console.log("fallback");
}
try {
  test(o);
} catch (e) {
  console.log(e.name, e.message);
}
```

## prints {"mode":"minify"}: code

```
let o={get ref(){console.log("get");throw Error("boom")}};function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log("fallback")}try{test(o)}catch(e){console.log(e.name,e.message)}
```

## prints {"ecma":2020,"compress":{"ecma":2020},"mangle":false,"module":false,"mode":"minify"}: code

```
let o={get ref(){console.log(`get`);throw Error(`boom`)}};function test(o){o.ref?.run()||console.log(`fallback`)}try{test(o)}catch(e){console.log(e.name,e.message)}
```

## prints {"mode":"copy"}: code

```
let o={get ref(){console.log('get');throw Error('boom')}};function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log('fallback')}try{test(o)}catch(e){console.log(e.name,e.message)}

```

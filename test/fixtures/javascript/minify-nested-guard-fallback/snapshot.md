## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] ,[17,18] name[19,20] )[20,21] {[22,23] if[28,30] ([31,32] name[32,33] )[33,34] {[35,36] if[45,47] ([48,49] name[49,50] ([50,51] )[51,52] )[52,53] return[54,60] name[61,62] .[62,63] name[63,68] ;[68,69] }[74,75] return[80,86] null[87,91] ;[91,92] }[93,94] function[95,103] name[104,109] ([109,110] )[110,111] {[112,113] name[114,121] .[121,122] name[122,125] ([125,126] string[126,133|127,132]="check" )[133,134] ;[134,135] return[136,142] true[143,147] ;[147,148] }[149,150] name[151,158] .[158,159] name[159,162] ([162,163] name[163,169] ([169,170] null[170,174] ,[174,175] name[176,181] )[181,182] ,[182,183] name[184,190] ([190,191] {[191,192] name[192,197] :[197,198] num[199,200] }[200,201] ,[201,202] name[203,208] )[208,209] )[209,210] ;[210,211] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: FunctionDeclaration[0,94]
    id: Identifier[9,15] name="select"
    params[0]: Identifier[16,17] name="a"
    params[1]: Identifier[19,20] name="b"
    body: BlockStatement[22,94]
      body[0]: IfStatement[28,75]
        test: Identifier[32,33] name="a"
        consequent: BlockStatement[35,75]
          body: IfStatement[45,69]
            test: CallExpression[49,52]
              callee: Identifier[49,50] name="b"
            consequent: ReturnStatement[54,69]
              argument: MemberExpression[61,68]
                object: Identifier[61,62] name="a"
                property: Identifier[63,68] name="value"
      body[1]: ReturnStatement[80,92]
        argument: Literal[87,91] raw="null"
  body[1]: FunctionDeclaration[95,150]
    id: Identifier[104,109] name="check"
    body: BlockStatement[112,150]
      body[0]: ExpressionStatement[114,135]
        expression: CallExpression[114,134]
          callee: MemberExpression[114,125]
            object: Identifier[114,121] name="console"
            property: Identifier[122,125] name="log"
          arguments: Literal[126,133] value="check" raw="\"check\""
      body[1]: ReturnStatement[136,148]
        argument: Literal[143,147] value=true raw="true"
  body[2]: ExpressionStatement[151,211]
    expression: CallExpression[151,210]
      callee: MemberExpression[151,162]
        object: Identifier[151,158] name="console"
        property: Identifier[159,162] name="log"
      arguments[0]: CallExpression[163,182]
        callee: Identifier[163,169] name="select"
        arguments[0]: Literal[170,174] raw="null"
        arguments[1]: Identifier[176,181] name="check"
      arguments[1]: CallExpression[184,209]
        callee: Identifier[184,190] name="select"
        arguments[0]: ObjectExpression[191,201]
          properties: Property[192,200] kind="init"
            key: Identifier[192,197] name="value"
            value: Literal[199,200] value=3 raw="3"
        arguments[1]: Identifier[203,208] name="check"
```

## prints {"mode":"beautify"}: code

```
function select(a, b) {
  if (a) {
    if (b()) return a.value;
  }
  return null;
}
function check() {
  console.log("check");
  return true;
}
console.log(select(null, check), select({ value: 3 }, check));
```

## prints {"mode":"minify"}: code

```
function select(a,b){if(a){if(b())return a.value}return null}function check(){console.log("check");return true}console.log(select(null,check),select({value:3},check));
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function select(a,b){return a&&b()?a.value:null}function check(){return console.log(`check`),!0}console.log(select(null,check),select({value:3},check));
```

## prints {"mode":"minify","compress":{},"ecma":2020}: code

```
function select(e,c){return e&&c()?e.value:null}function check(){return console.log(`check`),!0}console.log(select(null,check),select({value:3},check));
```

## prints {"mode":"copy"}: code

```
function select(a, b) {
    if (a) {
        if (b()) return a.value;
    }
    return null;
}
function check() { console.log("check"); return true; }
console.log(select(null, check), select({value: 3}, check));

```

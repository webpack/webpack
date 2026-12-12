## tokenizes: tokens

```
const[0,5] name[6,18] =[19,20] ([21,22] )[22,23] =>[24,26] {[27,28] if[33,35] ([36,37] true[37,41] )[41,42] {[43,44] name[53,56] name[57,60] =[61,62] string[63,68|64,67]="api" ;[68,69] name[78,81] _=[82,84] string[85,88|86,87]="/" ;[88,89] return[98,104] new[105,108] name[109,115] ([115,116] name[116,119] )[119,120] .[120,121] name[121,127] ([127,128] string[128,150|129,149]="https://example.com/" .[150,151] name[151,157] )[157,158] ;[158,159] }[164,165] }[166,167] ;[167,168] name[169,172] name[173,176] =[177,178] name[179,191] ([191,192] )[192,193] ;[193,194] name[195,202] .[202,203] name[203,206] ([206,207] name[207,210] )[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: VariableDeclaration[0,168] kind="const"
    declarations: VariableDeclarator[6,167]
      id: Identifier[6,18] name="miniDynamics"
      init: ArrowFunctionExpression[21,167]
        body: BlockStatement[27,167]
          body: IfStatement[33,165]
            test: Literal[37,41] value=true raw="true"
            consequent: BlockStatement[43,165]
              body[0]: VariableDeclaration[53,69] kind="let"
                declarations: VariableDeclarator[57,68]
                  id: Identifier[57,60] name="url"
                  init: Literal[63,68] value="api" raw="\"api\""
              body[1]: ExpressionStatement[78,89]
                expression: AssignmentExpression[78,88] operator="+="
                  left: Identifier[78,81] name="url"
                  right: Literal[85,88] value="/" raw="\"/\""
              body[2]: ReturnStatement[98,159]
                argument: CallExpression[105,158]
                  callee: MemberExpression[105,127]
                    object: NewExpression[105,120]
                      callee: Identifier[109,115] name="String"
                      arguments: Identifier[116,119] name="url"
                    property: Identifier[121,127] name="concat"
                  arguments: MemberExpression[128,157]
                    object: Literal[128,150] value="https://example.com/" raw="\"https://example.com/\""
                    property: Identifier[151,157] name="length"
  body[1]: VariableDeclaration[169,194] kind="let"
    declarations: VariableDeclarator[173,193]
      id: Identifier[173,176] name="url"
      init: CallExpression[179,193]
        callee: Identifier[179,191] name="miniDynamics"
  body[2]: ExpressionStatement[195,212]
    expression: CallExpression[195,211]
      callee: MemberExpression[195,206]
        object: Identifier[195,202] name="console"
        property: Identifier[203,206] name="log"
      arguments: Identifier[207,210] name="url"
```

## prints {"mode":"beautify"}: code

```
const miniDynamics =
  () => {
    if (true) {
      let url = "api";
      url += "/";
      return new String(url).concat("https://example.com/".length);
    }
  };
let url = miniDynamics();
console.log(url);
```

## prints {"mode":"minify"}: code

```
const miniDynamics=()=>{if(true){let url="api";url+="/";return new String(url).concat("https://example.com/".length)}};let url=miniDynamics();console.log(url);
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false}: code

```
let url=new String("api/").concat(20);console.log(url);
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":true}: code

```
let url=new String("api/").concat(20);console.log(url);
```

## prints {"mode":"copy"}: code

```
const miniDynamics = () => {
    if (true) {
        let url = "api";
        url += "/";
        return new String(url).concat("https://example.com/".length);
    }
};
let url = miniDynamics();
console.log(url);

```

## tokenizes: tokens

```
const[0,5] name[6,20] =[21,22] ([23,24] )[24,25] =>[26,28] {[29,30] name[35,38] name[39,44] =[45,46] num[47,48] ;[48,49] return[54,60] ([61,62] name[62,70] )[70,71] =>[72,74] {[75,76] name[85,90] _=[91,93] name[94,102] ;[102,103] return[112,118] name[119,124] ;[124,125] }[130,131] ;[131,132] }[133,134] ;[134,135] new[137,140] ([141,142] class[142,147] name[148,151] {[152,153] [[158,159] name[159,173] ([173,174] )[174,175] ][175,176] ([176,177] )[177,178] {[179,180] name[189,196] .[196,197] name[197,200] ([200,201] string[201,216|202,215]="Hello, world!" )[216,217] ;[217,218] }[223,224] }[225,226] )[226,227] ([227,228] )[228,229] ;[229,230] export[232,238] {[239,240] }[240,241] ;[241,242] export[244,250] const[251,256] name[257,262] =[263,264] ([265,266] function[266,274] ([275,276] )[276,277] {[278,279] var[281,284] name[285,290] =[291,292] num[293,294] ;[294,295] return[297,303] function[304,312] ([313,314] name[314,320] )[320,321] {[322,323] return[324,330] name[331,336] _=[337,339] name[340,346] ;[346,347] }[348,349] ;[349,350] }[351,352] )[352,353] ([353,354] )[354,355] ;[355,356] end=357
```

## parses: tree

```
Program[0,357] sourceType="module"
  body[0]: VariableDeclaration[0,135] kind="const"
    declarations: VariableDeclarator[6,134]
      id: Identifier[6,20] name="createCounter1"
      init: ArrowFunctionExpression[23,134]
        body: BlockStatement[29,134]
          body[0]: VariableDeclaration[35,49] kind="let"
            declarations: VariableDeclarator[39,48]
              id: Identifier[39,44] name="count"
              init: Literal[47,48] value=0 raw="0"
          body[1]: ReturnStatement[54,132]
            argument: ArrowFunctionExpression[61,131]
              params: Identifier[62,70] name="numToAdd"
              body: BlockStatement[75,131]
                body[0]: ExpressionStatement[85,103]
                  expression: AssignmentExpression[85,102] operator="+="
                    left: Identifier[85,90] name="count"
                    right: Identifier[94,102] name="numToAdd"
                body[1]: ReturnStatement[112,125]
                  argument: Identifier[119,124] name="count"
  body[1]: ExpressionStatement[137,230]
    expression: NewExpression[137,229]
      callee: ClassExpression[142,226]
        id: Identifier[148,151] name="Foo"
        body: ClassBody[152,226]
          body: MethodDefinition[158,224] computed kind="method"
            key: CallExpression[159,175]
              callee: Identifier[159,173] name="createCounter1"
            value: FunctionExpression[176,224]
              body: BlockStatement[179,224]
                body: ExpressionStatement[189,218]
                  expression: CallExpression[189,217]
                    callee: MemberExpression[189,200]
                      object: Identifier[189,196] name="console"
                      property: Identifier[197,200] name="log"
                    arguments: Literal[201,216] value="Hello, world!" raw="\"Hello, world!\""
  body[2]: ExportNamedDeclaration[232,242]
  body[3]: ExportNamedDeclaration[244,356]
    declaration: VariableDeclaration[251,356] kind="const"
      declarations: VariableDeclarator[257,355]
        id: Identifier[257,262] name="other"
        init: CallExpression[265,355]
          callee: FunctionExpression[266,352]
            body: BlockStatement[278,352]
              body[0]: VariableDeclaration[281,295] kind="var"
                declarations: VariableDeclarator[285,294]
                  id: Identifier[285,290] name="value"
                  init: Literal[293,294] value=2 raw="2"
              body[1]: ReturnStatement[297,350]
                argument: FunctionExpression[304,349]
                  params: Identifier[314,320] name="amount"
                  body: BlockStatement[322,349]
                    body: ReturnStatement[324,347]
                      argument: AssignmentExpression[331,346] operator="+="
                        left: Identifier[331,336] name="value"
                        right: Identifier[340,346] name="amount"
```

## prints {"mode":"beautify"}: code

```
const createCounter1 = () => {
  let count = 0;
  return (numToAdd) => {
    count += numToAdd;
    return count;
  };
};

new class Foo {
  [createCounter1()]() {
    console.log("Hello, world!");
  }
}();

export {};

export const other =
  function () {
    var value = 2;
    return function (amount) {
      return value += amount;
    };
  }();
```

## prints {"mode":"minify"}: code

```
const createCounter1=()=>{let count=0;return numToAdd=>{count+=numToAdd;return count}};new class Foo{[createCounter1()](){console.log("Hello, world!")}};export{};export const other=function(){var value=2;return function(amount){return value+=amount}}();
```

## prints {"mode":"minify","module":true,"compress":{"defaults":true,"passes":2,"arguments":false,"arrows":false,"booleans":false,"booleans_as_integers":false,"collapse_vars":false,"comparisons":false,"computed_props":false,"conditionals":false,"dead_code":false,"directives":false,"drop_console":false,"drop_debugger":false,"evaluate":false,"expression":false,"hoist_funs":false,"hoist_props":false,"hoist_vars":false,"if_return":false,"join_vars":false,"keep_classnames":false,"keep_fargs":false,"keep_fnames":false,"keep_infinity":false,"loops":false,"negate_iife":false,"properties":false,"reduce_funcs":false,"reduce_vars":false,"side_effects":false,"switches":false,"typeofs":false,"unsafe":false,"unsafe_arrows":false,"unsafe_comps":false,"unsafe_Function":false,"unsafe_math":false,"unsafe_symbols":false,"unsafe_methods":false,"unsafe_proto":false,"unsafe_regexp":false,"unsafe_undefined":false,"unused":false},"mangle":false}: code

```
new class{[(count=>numToAdd=>count+=numToAdd)(0)](){console.log("Hello, world!")}};export{};export const other=function(value){return function(amount){return value+=amount}}(2);
```

## prints {"mode":"minify","module":true,"compress":{"defaults":true,"passes":2,"arguments":false,"arrows":false,"booleans":false,"booleans_as_integers":false,"collapse_vars":false,"comparisons":false,"computed_props":false,"conditionals":false,"dead_code":false,"directives":false,"drop_console":false,"drop_debugger":false,"evaluate":false,"expression":false,"hoist_funs":false,"hoist_props":false,"hoist_vars":false,"if_return":false,"join_vars":false,"keep_classnames":false,"keep_fargs":false,"keep_fnames":false,"keep_infinity":false,"loops":false,"negate_iife":false,"properties":false,"reduce_funcs":false,"reduce_vars":false,"side_effects":false,"switches":false,"typeofs":false,"unsafe":false,"unsafe_arrows":false,"unsafe_comps":false,"unsafe_Function":false,"unsafe_math":false,"unsafe_symbols":false,"unsafe_methods":false,"unsafe_proto":false,"unsafe_regexp":false,"unsafe_undefined":false,"unused":false,"inline":false},"mangle":false}: code

```
let createCounter1=()=>{let count=0;return numToAdd=>count+=numToAdd};new class{[createCounter1()](){console.log("Hello, world!")}};export{};export const other=function(){var value=2;return function(amount){return value+=amount}}();
```

## prints {"mode":"copy"}: code

```
const createCounter1 = () => {
    let count = 0;
    return (numToAdd) => {
        count += numToAdd;
        return count;
    };
};

new (class Foo {
    [createCounter1()]() {
        console.log("Hello, world!");
    }
})();

export {};

export const other = (function () {
 var value = 2;
 return function (amount) { return value += amount; };
})();

```

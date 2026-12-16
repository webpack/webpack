## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] comment[17,39|19,37|17,19]/* ([40,41] ([41,42] ([45,46] name[46,53] =[54,55] {[56,57] }[57,58] )[58,59] =>[60,62] name[63,70] )[71,72] ([72,73] )[73,74] )[74,75] ;[75,76] const[78,83] name[84,92] =[93,94] comment[95,117|97,115|95,97]/* ([118,119] ([119,120] function[123,131] ([131,132] )[132,133] {[134,135] return[136,142] name[143,152] }[153,154] )[155,156] ([156,157] )[157,158] )[158,159] ;[159,160] const[162,167] name[168,175] =[176,177] comment[178,200|180,198|178,180]/* ([201,202] ([202,203] comment[206,246|208,244|206,208]/* ([249,250] name[250,257] =[258,259] {[260,261] }[261,262] )[262,263] =>[264,266] name[267,274] )[275,276] ([276,277] )[277,278] )[278,279] ;[279,280] end=281
```

## parses: tree

```
Program[0,281] sourceType="module"
  body[0]: VariableDeclaration[0,76] kind="const"
    declarations: VariableDeclarator[6,75]
      id: Identifier[6,14] name="helpers1"
      init: CallExpression[41,74]
        callee: ArrowFunctionExpression[45,70] expression
          params: AssignmentPattern[46,58]
            left: Identifier[46,53] name="helpers"
            right: ObjectExpression[56,58]
          body: Identifier[63,70] name="helpers"
  body[1]: VariableDeclaration[78,160] kind="const"
    declarations: VariableDeclarator[84,159]
      id: Identifier[84,92] name="helpers2"
      init: CallExpression[119,158]
        callee: FunctionExpression[123,154]
          body: BlockStatement[134,154]
            body: ReturnStatement[136,152]
              argument: Identifier[143,152] name="something"
  body[2]: VariableDeclaration[162,280] kind="const"
    declarations: VariableDeclarator[168,279]
      id: Identifier[168,175] name="helpers"
      init: CallExpression[202,278]
        callee: ArrowFunctionExpression[249,274] expression
          params: AssignmentPattern[250,262]
            left: Identifier[250,257] name="helpers"
            right: ObjectExpression[260,262]
          body: Identifier[267,274] name="helpers"
```

## prints {"mode":"beautify"}: code

```
const helpers1 = ((helpers = {}) => helpers)();

const helpers2 =
  function () {
    return something;
  }();

const helpers = ((helpers = {}) => helpers)();
```

## prints {"mode":"minify"}: code

```
const helpers1=((helpers={})=>helpers)();const helpers2=function(){return something}();const helpers=((helpers={})=>helpers)();
```

## prints {"mode":"copy"}: code

```
const helpers1 = /** @type {Helpers} */ ((
  (helpers = {}) => helpers
)());

const helpers2 = /** @type {Helpers} */ ((
  function() { return something }
)());

const helpers = /** @type {Helpers} */ ((
  /** @param {Partial<Helpers>} helpers */
  (helpers = {}) => helpers
)());

```

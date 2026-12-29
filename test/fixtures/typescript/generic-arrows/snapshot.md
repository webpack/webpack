## blanks: code

```
const one =     (value   ) => value;
const two =    (value   )    => value;
const constrained =                         (value   ) => value;
const asyncOne = async    (value   ) => value;

```

## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([16,17] name[17,22] )[25,26] =>[27,29] name[30,35] ;[35,36] const[37,42] name[43,46] =[47,48] ([52,53] name[53,58] )[61,62] =>[66,68] name[69,74] ;[74,75] const[76,81] name[82,93] =[94,95] ([120,121] name[121,126] )[129,130] =>[131,133] name[134,139] ;[139,140] const[141,146] name[147,155] =[156,157] name[158,163] ([167,168] name[168,173] )[176,177] =>[178,180] name[181,186] ;[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="const"
    declarations: VariableDeclarator[6,35]
      id: Identifier[6,9] name="one"
      init: ArrowFunctionExpression[16,35] expression
        params: Identifier[17,22] name="value"
        body: Identifier[30,35] name="value"
  body[1]: VariableDeclaration[37,75] kind="const"
    declarations: VariableDeclarator[43,74]
      id: Identifier[43,46] name="two"
      init: ArrowFunctionExpression[52,74] expression
        params: Identifier[53,58] name="value"
        body: Identifier[69,74] name="value"
  body[2]: VariableDeclaration[76,140] kind="const"
    declarations: VariableDeclarator[82,139]
      id: Identifier[82,93] name="constrained"
      init: ArrowFunctionExpression[120,139] expression
        params: Identifier[121,126] name="value"
        body: Identifier[134,139] name="value"
  body[3]: VariableDeclaration[141,187] kind="const"
    declarations: VariableDeclarator[147,186]
      id: Identifier[147,155] name="asyncOne"
      init: ArrowFunctionExpression[158,186] expression async
        params: Identifier[168,173] name="value"
        body: Identifier[181,186] name="value"
```

## prints {"mode":"beautify"}: code

```
const one = (value) => value;
const two = (value) => value;
const constrained = (value) => value;
const asyncOne = async (value) => value;
```

## prints {"mode":"minify"}: code

```
const one=value=>value;const two=value=>value;const constrained=value=>value;const asyncOne=async value=>value;
```

## prints {"mode":"copy"}: code

```
const one =     (value   ) => value;
const two =    (value   )    => value;
const constrained =                         (value   ) => value;
const asyncOne = async    (value   ) => value;

```

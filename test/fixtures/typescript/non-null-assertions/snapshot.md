## blanks: code

```
const a = maybe ;
const b = maybe .property;
const c = maybe [0];
const d = maybe  ;
const e = call() .result ;
maybe  = 1;
const f = maybe 
(1);
const g = maybe  == other;
const h = maybe !== other;

```

## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,15] ;[16,17] const[18,23] name[24,25] =[26,27] name[28,33] .[34,35] name[35,43] ;[43,44] const[45,50] name[51,52] =[53,54] name[55,60] [[61,62] num[62,63] ][63,64] ;[64,65] const[66,71] name[72,73] =[74,75] name[76,81] ;[83,84] const[85,90] name[91,92] =[93,94] name[95,99] ([99,100] )[100,101] .[102,103] name[103,109] ;[110,111] name[112,117] =[119,120] num[121,122] ;[122,123] const[124,129] name[130,131] =[132,133] name[134,139] ([141,142] num[142,143] )[143,144] ;[144,145] const[146,151] name[152,153] =[154,155] name[156,161] ==/!=/===/!==[163,165] name[166,171] ;[171,172] const[173,178] name[179,180] =[181,182] name[183,188] ==/!=/===/!==[189,192] name[193,198] ;[198,199] end=200
```

## parses: tree

```
Program[0,200] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,7] name="a"
      init: Identifier[10,15] name="maybe"
  body[1]: VariableDeclaration[18,44] kind="const"
    declarations: VariableDeclarator[24,43]
      id: Identifier[24,25] name="b"
      init: MemberExpression[28,43]
        object: Identifier[28,33] name="maybe"
        property: Identifier[35,43] name="property"
  body[2]: VariableDeclaration[45,65] kind="const"
    declarations: VariableDeclarator[51,64]
      id: Identifier[51,52] name="c"
      init: MemberExpression[55,64] computed
        object: Identifier[55,60] name="maybe"
        property: Literal[62,63] value=0 raw="0"
  body[3]: VariableDeclaration[66,84] kind="const"
    declarations: VariableDeclarator[72,81]
      id: Identifier[72,73] name="d"
      init: Identifier[76,81] name="maybe"
  body[4]: VariableDeclaration[85,111] kind="const"
    declarations: VariableDeclarator[91,109]
      id: Identifier[91,92] name="e"
      init: MemberExpression[95,109]
        object: CallExpression[95,101]
          callee: Identifier[95,99] name="call"
        property: Identifier[103,109] name="result"
  body[5]: ExpressionStatement[112,123]
    expression: AssignmentExpression[112,122] operator="="
      left: Identifier[112,117] name="maybe"
      right: Literal[121,122] value=1 raw="1"
  body[6]: VariableDeclaration[124,145] kind="const"
    declarations: VariableDeclarator[130,144]
      id: Identifier[130,131] name="f"
      init: CallExpression[134,144]
        callee: Identifier[134,139] name="maybe"
        arguments: Literal[142,143] value=1 raw="1"
  body[7]: VariableDeclaration[146,172] kind="const"
    declarations: VariableDeclarator[152,171]
      id: Identifier[152,153] name="g"
      init: BinaryExpression[156,171] operator="=="
        left: Identifier[156,161] name="maybe"
        right: Identifier[166,171] name="other"
  body[8]: VariableDeclaration[173,199] kind="const"
    declarations: VariableDeclarator[179,198]
      id: Identifier[179,180] name="h"
      init: BinaryExpression[183,198] operator="!=="
        left: Identifier[183,188] name="maybe"
        right: Identifier[193,198] name="other"
```

## prints {"mode":"beautify"}: code

```
const a = maybe;
const b = maybe.property;
const c = maybe[0];
const d = maybe;
const e = call().result;
maybe = 1;
const f = maybe(1);
const g = maybe == other;
const h = maybe !== other;
```

## prints {"mode":"minify"}: code

```
const a=maybe;const b=maybe.property;const c=maybe[0];const d=maybe;const e=call().result;maybe=1;const f=maybe(1);const g=maybe==other;const h=maybe!==other;
```

## prints {"mode":"copy"}: code

```
const a = maybe ;
const b = maybe .property;
const c = maybe [0];
const d = maybe  ;
const e = call() .result ;
maybe  = 1;
const f = maybe 
(1);
const g = maybe  == other;
const h = maybe !== other;

```

## writes TypeScript's nodes: tree

```
Program[0,200] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,7] name="a"
      init: TSNonNullExpression[10,16]
        expression: Identifier[10,15] name="maybe"
  body[1]: VariableDeclaration[18,44] kind="const"
    declarations: VariableDeclarator[24,43]
      id: Identifier[24,25] name="b"
      init: MemberExpression[28,43]
        object: TSNonNullExpression[28,34]
          expression: Identifier[28,33] name="maybe"
        property: Identifier[35,43] name="property"
  body[2]: VariableDeclaration[45,65] kind="const"
    declarations: VariableDeclarator[51,64]
      id: Identifier[51,52] name="c"
      init: MemberExpression[55,64] computed
        object: TSNonNullExpression[55,61]
          expression: Identifier[55,60] name="maybe"
        property: Literal[62,63] value=0 raw="0"
  body[3]: VariableDeclaration[66,84] kind="const"
    declarations: VariableDeclarator[72,83]
      id: Identifier[72,73] name="d"
      init: TSNonNullExpression[76,83]
        expression: TSNonNullExpression[76,82]
          expression: Identifier[76,81] name="maybe"
  body[4]: VariableDeclaration[85,111] kind="const"
    declarations: VariableDeclarator[91,110]
      id: Identifier[91,92] name="e"
      init: TSNonNullExpression[95,110]
        expression: MemberExpression[95,109]
          object: TSNonNullExpression[95,102]
            expression: CallExpression[95,101]
              callee: Identifier[95,99] name="call"
          property: Identifier[103,109] name="result"
  body[5]: ExpressionStatement[112,123]
    expression: AssignmentExpression[112,122] operator="="
      left: TSNonNullExpression[112,118]
        expression: Identifier[112,117] name="maybe"
      right: Literal[121,122] value=1 raw="1"
  body[6]: VariableDeclaration[124,145] kind="const"
    declarations: VariableDeclarator[130,144]
      id: Identifier[130,131] name="f"
      init: CallExpression[134,144]
        callee: TSNonNullExpression[134,140]
          expression: Identifier[134,139] name="maybe"
        arguments: Literal[142,143] value=1 raw="1"
  body[7]: VariableDeclaration[146,172] kind="const"
    declarations: VariableDeclarator[152,171]
      id: Identifier[152,153] name="g"
      init: BinaryExpression[156,171] operator="=="
        left: TSNonNullExpression[156,162]
          expression: Identifier[156,161] name="maybe"
        right: Identifier[166,171] name="other"
  body[8]: VariableDeclaration[173,199] kind="const"
    declarations: VariableDeclarator[179,198]
      id: Identifier[179,180] name="h"
      init: BinaryExpression[183,198] operator="!=="
        left: Identifier[183,188] name="maybe"
        right: Identifier[193,198] name="other"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const a = maybe!;
const b = maybe!.property;
const c = maybe![0];
const d = maybe!!;
const e = call()!.result!;
maybe! = 1;
const f = maybe!(1);
const g = maybe! == other;
const h = maybe !== other;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const a=maybe!;const b=maybe!.property;const c=maybe![0];const d=maybe!!;const e=call()!.result!;maybe! =1;const f=maybe!(1);const g=maybe! ==other;const h=maybe!==other;
```

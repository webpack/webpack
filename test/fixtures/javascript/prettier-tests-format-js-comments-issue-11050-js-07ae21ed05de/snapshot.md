## tokenizes: tokens

```
name[0,4] =[5,6] comment[9,25|11,23|9,11]/* ([28,29] name[29,33] ,[33,34] name[35,39] ,[39,40] name[41,45] ,[45,46] name[47,51] ,[51,52] name[53,57] )[57,58] =>[59,61] ([62,63] name[63,67] ,[67,68] name[69,73] ,[73,74] name[75,79] ,[79,80] name[81,85] ,[85,86] name[87,92] ,[92,93] name[94,99] ,[99,100] name[101,106] )[106,107] =>[108,110] string[111,117|112,116]="blah" name[119,123] =[124,125] comment[128,144|130,142|128,130]/* ([150,151] name[151,155] ,[155,156] name[157,161] ,[161,162] name[163,167] ,[167,168] name[169,173] ,[173,174] name[175,179] )[179,180] =>[181,183] ([188,189] name[189,193] ,[193,194] name[195,199] ,[199,200] name[201,205] ,[205,206] name[207,211] ,[211,212] name[213,218] ,[218,219] name[220,225] ,[225,226] name[227,232] )[232,233] =>[234,236] string[243,249|244,248]="blah" ;[249,250] name[252,264] =[265,266] comment[269,410|271,410|269,271]// ([415,416] {[416,417] name[418,422] }[423,424] ,[424,425] {[426,427] name[428,432] }[433,434] )[434,435] =>[436,438] ([443,444] name[444,448] ,[448,449] name[450,454] )[454,455] =>[456,458] {[459,460] return[467,473] null[474,478] ;[478,479] }[484,485] ;[485,486] end=487
```

## parses: tree

```
Program[0,487] sourceType="module"
  body[0]: ExpressionStatement[0,117]
    expression: AssignmentExpression[0,117] operator="="
      left: Identifier[0,4] name="test"
      right: ArrowFunctionExpression[28,117] expression
        params[0]: Identifier[29,33] name="arg1"
        params[1]: Identifier[35,39] name="arg2"
        params[2]: Identifier[41,45] name="arg3"
        params[3]: Identifier[47,51] name="arg4"
        params[4]: Identifier[53,57] name="arg5"
        body: ArrowFunctionExpression[62,117] expression
          params[0]: Identifier[63,67] name="arg6"
          params[1]: Identifier[69,73] name="art7"
          params[2]: Identifier[75,79] name="arg8"
          params[3]: Identifier[81,85] name="arg9"
          params[4]: Identifier[87,92] name="arg10"
          params[5]: Identifier[94,99] name="arg11"
          params[6]: Identifier[101,106] name="arg12"
          body: Literal[111,117] value="blah" raw="'blah'"
  body[1]: ExpressionStatement[119,250]
    expression: AssignmentExpression[119,249] operator="="
      left: Identifier[119,123] name="test"
      right: ArrowFunctionExpression[150,249] expression
        params[0]: Identifier[151,155] name="arg1"
        params[1]: Identifier[157,161] name="arg2"
        params[2]: Identifier[163,167] name="arg3"
        params[3]: Identifier[169,173] name="arg4"
        params[4]: Identifier[175,179] name="arg5"
        body: ArrowFunctionExpression[188,249] expression
          params[0]: Identifier[189,193] name="arg6"
          params[1]: Identifier[195,199] name="art7"
          params[2]: Identifier[201,205] name="arg8"
          params[3]: Identifier[207,211] name="arg9"
          params[4]: Identifier[213,218] name="arg10"
          params[5]: Identifier[220,225] name="arg11"
          params[6]: Identifier[227,232] name="arg12"
          body: Literal[243,249] value="blah" raw="\"blah\""
  body[2]: ExpressionStatement[252,486]
    expression: AssignmentExpression[252,485] operator="="
      left: Identifier[252,264] name="testFunction"
      right: ArrowFunctionExpression[415,485] expression
        params[0]: ObjectPattern[416,424]
          properties: Property[418,422] shorthand kind="init"
            key: Identifier[418,422] name="foo1"
            value: Identifier[418,422] name="foo1"
        params[1]: ObjectPattern[426,434]
          properties: Property[428,432] shorthand kind="init"
            key: Identifier[428,432] name="foo2"
            value: Identifier[428,432] name="foo2"
        body: ArrowFunctionExpression[443,485]
          params[0]: Identifier[444,448] name="foo3"
          params[1]: Identifier[450,454] name="foo4"
          body: BlockStatement[459,485]
            body: ReturnStatement[467,479]
              argument: Literal[474,478] raw="null"
```

## prints {"mode":"beautify"}: code

```
test =
  (arg1, arg2, arg3, arg4, arg5) => (
    arg6,
    art7,
    arg8,
    arg9,
    arg10,
    arg11,
    arg12
  ) => "blah";
test =
  (arg1, arg2, arg3, arg4, arg5) => (
    arg6,
    art7,
    arg8,
    arg9,
    arg10,
    arg11,
    arg12
  ) => "blah";
testFunction = ({ foo1 }, { foo2 }) => (foo3, foo4) => null;
```

## prints {"mode":"minify"}: code

```
test=(arg1,arg2,arg3,arg4,arg5)=>(arg6,art7,arg8,arg9,arg10,arg11,arg12)=>"blah";test=(arg1,arg2,arg3,arg4,arg5)=>(arg6,art7,arg8,arg9,arg10,arg11,arg12)=>"blah";testFunction=({foo1},{foo2})=>(foo3,foo4)=>null;
```

## prints {"mode":"copy"}: code

```
test =
  /* @ts-ignore */
  (arg1, arg2, arg3, arg4, arg5) => (arg6, art7, arg8, arg9, arg10, arg11, arg12) => 'blah'

test =
  /* @ts-ignore */

    (arg1, arg2, arg3, arg4, arg5) =>
    (arg6, art7, arg8, arg9, arg10, arg11, arg12) =>
      "blah";

testFunction =
  // @ts-ignore ts-migrate(7031) FIXME: Binding element 'terms' implicitly has an 'any' ty... Remove this comment to see the full error message
    ({ foo1 }, { foo2 }) =>
    (foo3, foo4) => {
      return null;
    };

```

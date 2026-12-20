## tokenizes: tokens

```
const[0,5] [[6,7] name[8,14] ][15,16] =[17,18] name[19,24] .[24,25] name[25,31] ([31,32] ([35,36] )[36,37] =>[38,40] [[41,42] name[42,53] ,[53,54] name[55,62] ,[62,63] name[64,75] ,[75,76] name[77,84] ][84,85] ,[85,86] [[89,90] name[90,98] ][98,99] )[100,101] ;[101,102] const[104,109] [[110,111] name[112,118] ][119,120] =[121,122] name[123,128] .[128,129] name[129,135] ([135,136] ([139,140] name[140,151] ,[151,152] name[153,160] ,[160,161] )[162,163] =>[164,166] [[167,168] name[168,179] ,[179,180] name[181,188] ][188,189] ,[189,190] [[193,194] name[194,202] ][202,203] )[204,205] ;[205,206] end=207
```

## parses: tree

```
Program[0,207] sourceType="module"
  body[0]: VariableDeclaration[0,102] kind="const"
    declarations: VariableDeclarator[6,101]
      id: ArrayPattern[6,16]
        elements: Identifier[8,14] name="first1"
      init: CallExpression[19,101]
        callee: MemberExpression[19,31]
          object: Identifier[19,24] name="array"
          property: Identifier[25,31] name="reduce"
        arguments[0]: ArrowFunctionExpression[35,85] expression
          body: ArrayExpression[41,85]
            elements[0]: Identifier[42,53] name="accumulator"
            elements[1]: Identifier[55,62] name="element"
            elements[2]: Identifier[64,75] name="accumulator"
            elements[3]: Identifier[77,84] name="element"
        arguments[1]: ArrayExpression[89,99]
          elements: Identifier[90,98] name="fullName"
  body[1]: VariableDeclaration[104,206] kind="const"
    declarations: VariableDeclarator[110,205]
      id: ArrayPattern[110,120]
        elements: Identifier[112,118] name="first2"
      init: CallExpression[123,205]
        callee: MemberExpression[123,135]
          object: Identifier[123,128] name="array"
          property: Identifier[129,135] name="reduce"
        arguments[0]: ArrowFunctionExpression[139,189] expression
          params[0]: Identifier[140,151] name="accumulator"
          params[1]: Identifier[153,160] name="element"
          body: ArrayExpression[167,189]
            elements[0]: Identifier[168,179] name="accumulator"
            elements[1]: Identifier[181,188] name="element"
        arguments[1]: ArrayExpression[193,203]
          elements: Identifier[194,202] name="fullName"
```

## prints {"mode":"beautify"}: code

```
const [first1] =
  array.reduce(() => [accumulator, element, accumulator, element], [fullName]);

const [first2] =
  array.reduce((accumulator, element) => [accumulator, element], [fullName]);
```

## prints {"mode":"minify"}: code

```
const[first1]=array.reduce(()=>[accumulator,element,accumulator,element],[fullName]);const[first2]=array.reduce((accumulator,element)=>[accumulator,element],[fullName]);
```

## prints {"mode":"copy"}: code

```
const [ first1 ] = array.reduce(
  () => [accumulator, element, accumulator, element],
  [fullName]
);

const [ first2 ] = array.reduce(
  (accumulator, element, ) => [accumulator, element],
  [fullName]
);

```

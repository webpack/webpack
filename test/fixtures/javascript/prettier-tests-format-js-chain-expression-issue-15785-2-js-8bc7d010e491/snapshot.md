## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] name[17,23] .[23,24] name[24,31] ([31,32] name[32,50] )[50,51] .[51,52] name[52,58] ([58,59] ([62,63] [[63,64] name[64,73] ][73,74] )[74,75] =>[76,78] name[79,102] ?.[102,104] name[104,112] ([112,113] name[113,122] )[122,123] ,[123,124] )[125,126] ;[126,127] const[128,133] name[134,143] =[144,145] name[146,152] .[152,153] name[153,160] ([160,161] name[161,179] )[179,180] .[180,181] name[181,187] ([187,188] ([191,192] [[192,193] name[193,202] ][202,203] )[203,204] =>[205,207] name[208,231] .[231,232] name[232,240] ([240,241] name[241,250] )[250,251] ,[251,252] )[253,254] ;[254,255] end=256
```

## parses: tree

```
Program[0,256] sourceType="module"
  body[0]: VariableDeclaration[0,127] kind="const"
    declarations: VariableDeclarator[6,126]
      id: Identifier[6,14] name="theValue"
      init: CallExpression[17,126]
        callee: MemberExpression[17,58]
          object: CallExpression[17,51]
            callee: MemberExpression[17,31]
              object: Identifier[17,23] name="Object"
              property: Identifier[24,31] name="entries"
            arguments: Identifier[32,50] name="someLongObjectName"
          property: Identifier[52,58] name="filter"
        arguments: ArrowFunctionExpression[62,123] expression
          params: ArrayPattern[63,74]
            elements: Identifier[64,73] name="listingId"
          body: ChainExpression[79,123]
            expression: CallExpression[79,123]
              callee: MemberExpression[79,112] optional
                object: Identifier[79,102] name="someListToCompareToHere"
                property: Identifier[104,112] name="includes"
              arguments: Identifier[113,122] name="listingId"
  body[1]: VariableDeclaration[128,255] kind="const"
    declarations: VariableDeclarator[134,254]
      id: Identifier[134,143] name="theValue2"
      init: CallExpression[146,254]
        callee: MemberExpression[146,187]
          object: CallExpression[146,180]
            callee: MemberExpression[146,160]
              object: Identifier[146,152] name="Object"
              property: Identifier[153,160] name="entries"
            arguments: Identifier[161,179] name="someLongObjectName"
          property: Identifier[181,187] name="filter"
        arguments: ArrowFunctionExpression[191,251] expression
          params: ArrayPattern[192,203]
            elements: Identifier[193,202] name="listingId"
          body: CallExpression[208,251]
            callee: MemberExpression[208,240]
              object: Identifier[208,231] name="someListToCompareToHere"
              property: Identifier[232,240] name="includes"
            arguments: Identifier[241,250] name="listingId"
```

## prints {"mode":"beautify"}: code

```
const theValue =
  Object.entries(someLongObjectName).filter(
    ([listingId]) => someListToCompareToHere?.includes(listingId)
  );
const theValue2 =
  Object.entries(someLongObjectName).filter(
    ([listingId]) => someListToCompareToHere.includes(listingId)
  );
```

## prints {"mode":"minify"}: code

```
const theValue=Object.entries(someLongObjectName).filter(([listingId])=>someListToCompareToHere?.includes(listingId));const theValue2=Object.entries(someLongObjectName).filter(([listingId])=>someListToCompareToHere.includes(listingId));
```

## prints {"mode":"copy"}: code

```
const theValue = Object.entries(someLongObjectName).filter(
  ([listingId]) => someListToCompareToHere?.includes(listingId),
);
const theValue2 = Object.entries(someLongObjectName).filter(
  ([listingId]) => someListToCompareToHere.includes(listingId),
);

```

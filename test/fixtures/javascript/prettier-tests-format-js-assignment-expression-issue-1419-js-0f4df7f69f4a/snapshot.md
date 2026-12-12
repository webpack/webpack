## tokenizes: tokens

```
name[0,49] [[49,50] name[50,59] ][59,60] =[61,62] name[65,107] ?[112,113] name[114,118] .[118,119] name[119,122] ([122,123] )[123,124] +/-[125,126] name[127,169] :[174,175] num[176,177] ;[177,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body: ExpressionStatement[0,178]
    expression: AssignmentExpression[0,177] operator="="
      left: MemberExpression[0,60] computed
        object: Identifier[0,49] name="someReallyLongThingStoredInAMapWithAReallyBigName"
        property: Identifier[50,59] name="pageletID"
      right: ConditionalExpression[65,177]
        test: Identifier[65,107] name="_someVariableThatWeAreCheckingForFalsiness"
        consequent: BinaryExpression[114,169] operator="-"
          left: CallExpression[114,124]
            callee: MemberExpression[114,122]
              object: Identifier[114,118] name="Date"
              property: Identifier[119,122] name="now"
          right: Identifier[127,169] name="_someVariableThatWeAreCheckingForFalsiness"
        alternate: Literal[176,177] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
someReallyLongThingStoredInAMapWithAReallyBigName[pageletID] =
  _someVariableThatWeAreCheckingForFalsiness ? Date.now() -
    _someVariableThatWeAreCheckingForFalsiness : 0;
```

## prints {"mode":"minify"}: code

```
someReallyLongThingStoredInAMapWithAReallyBigName[pageletID]=_someVariableThatWeAreCheckingForFalsiness?Date.now()-_someVariableThatWeAreCheckingForFalsiness:0;
```

## prints {"mode":"copy"}: code

```
someReallyLongThingStoredInAMapWithAReallyBigName[pageletID] =
  _someVariableThatWeAreCheckingForFalsiness
    ? Date.now() - _someVariableThatWeAreCheckingForFalsiness
    : 0;

```

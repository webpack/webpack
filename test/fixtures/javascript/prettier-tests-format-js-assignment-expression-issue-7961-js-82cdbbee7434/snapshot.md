## tokenizes: tokens

```
comment[0,20|2,20|0,2]// name[21,30] .[30,31] name[31,40] .[40,41] name[41,71] =[72,73] name[74,78] .[78,79] name[79,84] .[84,85] name[85,91] .[91,92] name[92,96] .[96,97] name[97,102] ;[102,103] comment[105,153|107,153|105,107]// name[154,163] .[163,164] name[164,173] .[173,174] name[174,204] =[205,206] name[207,211] .[211,212] name[212,217] .[217,218] name[218,224] .[224,225] name[225,229] .[229,230] name[230,235] .[235,236] name[236,248] ([248,249] )[249,250] ;[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: ExpressionStatement[21,103]
    expression: AssignmentExpression[21,102] operator="="
      left: MemberExpression[21,71]
        object: MemberExpression[21,40]
          object: Identifier[21,30] name="something"
          property: Identifier[31,40] name="veeeeeery"
        property: Identifier[41,71] name="looooooooooooooooooooooooooong"
      right: MemberExpression[74,102]
        object: MemberExpression[74,96]
          object: MemberExpression[74,91]
            object: MemberExpression[74,84]
              object: Identifier[74,78] name="some"
              property: Identifier[79,84] name="other"
            property: Identifier[85,91] name="rather"
          property: Identifier[92,96] name="long"
        property: Identifier[97,102] name="chain"
  body[1]: ExpressionStatement[154,251]
    expression: AssignmentExpression[154,250] operator="="
      left: MemberExpression[154,204]
        object: MemberExpression[154,173]
          object: Identifier[154,163] name="something"
          property: Identifier[164,173] name="veeeeeery"
        property: Identifier[174,204] name="looooooooooooooooooooooooooong"
      right: CallExpression[207,250]
        callee: MemberExpression[207,248]
          object: MemberExpression[207,235]
            object: MemberExpression[207,229]
              object: MemberExpression[207,224]
                object: MemberExpression[207,217]
                  object: Identifier[207,211] name="some"
                  property: Identifier[212,217] name="other"
                property: Identifier[218,224] name="rather"
              property: Identifier[225,229] name="long"
            property: Identifier[230,235] name="chain"
          property: Identifier[236,248] name="functionCall"
```

## prints {"mode":"beautify"}: code

```
something.veeeeeery.looooooooooooooooooooooooooong =
  some.other.rather.long.chain;
something.veeeeeery.looooooooooooooooooooooooooong =
  some.other.rather.long.chain.functionCall();
```

## prints {"mode":"minify"}: code

```
something.veeeeeery.looooooooooooooooooooooooooong=some.other.rather.long.chain;something.veeeeeery.looooooooooooooooooooooooooong=some.other.rather.long.chain.functionCall();
```

## prints {"mode":"copy"}: code

```
// works as expected
something.veeeeeery.looooooooooooooooooooooooooong = some.other.rather.long.chain;

// does not work if it ends with a function call
something.veeeeeery.looooooooooooooooooooooooooong = some.other.rather.long.chain.functionCall();

```

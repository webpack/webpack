## tokenizes: tokens

```
const[0,5] name[6,34] =[35,36] this[37,41] .[41,42] name[42,57] .[57,58] name[58,79] .[79,80] name[80,100] ([100,101] )[101,102] ;[102,103] this[105,109] .[109,110] name[110,120] .[120,121] name[121,142] =[143,144] this[145,149] .[149,150] name[150,165] .[165,166] name[166,186] .[186,187] name[187,207] ([207,208] )[208,209] ;[209,210] this[212,216] .[216,217] name[217,244] .[244,245] name[245,263] =[264,265] this[266,270] .[270,271] name[271,298] .[298,299] name[299,317] =[318,319] num[320,321] ;[321,322] end=323
```

## parses: tree

```
Program[0,323] sourceType="module"
  body[0]: VariableDeclaration[0,103] kind="const"
    declarations: VariableDeclarator[6,102]
      id: Identifier[6,34] name="aVeryLongNameThatGoesOnAndOn"
      init: CallExpression[37,102]
        callee: MemberExpression[37,100]
          object: MemberExpression[37,79]
            object: MemberExpression[37,57]
              object: ThisExpression[37,41]
              property: Identifier[42,57] name="someOtherObject"
            property: Identifier[58,79] name="someOtherNestedObject"
          property: Identifier[80,100] name="someLongFunctionName"
  body[1]: ExpressionStatement[105,210]
    expression: AssignmentExpression[105,209] operator="="
      left: MemberExpression[105,142]
        object: MemberExpression[105,120]
          object: ThisExpression[105,109]
          property: Identifier[110,120] name="someObject"
        property: Identifier[121,142] name="someOtherNestedObject"
      right: CallExpression[145,209]
        callee: MemberExpression[145,207]
          object: MemberExpression[145,186]
            object: MemberExpression[145,165]
              object: ThisExpression[145,149]
              property: Identifier[150,165] name="someOtherObject"
            property: Identifier[166,186] name="whyNotNestAnotherOne"
          property: Identifier[187,207] name="someLongFunctionName"
  body[2]: ExpressionStatement[212,322]
    expression: AssignmentExpression[212,321] operator="="
      left: MemberExpression[212,263]
        object: MemberExpression[212,244]
          object: ThisExpression[212,216]
          property: Identifier[217,244] name="isaverylongmethodexpression"
        property: Identifier[245,263] name="withmultiplelevels"
      right: AssignmentExpression[266,321] operator="="
        left: MemberExpression[266,317]
          object: MemberExpression[266,298]
            object: ThisExpression[266,270]
            property: Identifier[271,298] name="isanotherverylongexpression"
          property: Identifier[299,317] name="thatisalsoassigned"
        right: Literal[320,321] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
const aVeryLongNameThatGoesOnAndOn =
  this.someOtherObject.someOtherNestedObject.someLongFunctionName();

this.someObject.someOtherNestedObject =
  this.someOtherObject.whyNotNestAnotherOne.someLongFunctionName();

this.isaverylongmethodexpression.withmultiplelevels =
  this.isanotherverylongexpression.thatisalsoassigned = 0;
```

## prints {"mode":"minify"}: code

```
const aVeryLongNameThatGoesOnAndOn=this.someOtherObject.someOtherNestedObject.someLongFunctionName();this.someObject.someOtherNestedObject=this.someOtherObject.whyNotNestAnotherOne.someLongFunctionName();this.isaverylongmethodexpression.withmultiplelevels=this.isanotherverylongexpression.thatisalsoassigned=0;
```

## prints {"mode":"copy"}: code

```
const aVeryLongNameThatGoesOnAndOn = this.someOtherObject.someOtherNestedObject.someLongFunctionName();

this.someObject.someOtherNestedObject = this.someOtherObject.whyNotNestAnotherOne.someLongFunctionName();

this.isaverylongmethodexpression.withmultiplelevels = this.isanotherverylongexpression.thatisalsoassigned = 0;

```

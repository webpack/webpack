## tokenizes: tokens

```
name[0,29] .[29,30] name[30,56] ([56,57] )[57,58] .[58,59] name[59,91] name[92,145] .[145,146] name[146,154] .[157,158] name[158,175] [[175,176] num[176,177] ][177,178] ;[178,179] name[180,234] .[234,235] name[235,275] ;[275,276] name[277,331] .[331,332] name[332,372] [[372,373] num[373,374] ][374,375] ;[375,376] name[378,384] ([384,385] name[388,399] ([399,400] name[400,409] .[409,410] name[410,418] ([418,419] )[419,420] )[420,421] .[421,422] name[422,444] ([444,445] name[445,451] .[451,452] name[452,457] )[457,458] [[458,459] num[459,460] ][460,461] .[461,462] name[462,467] .[467,468] name[468,480] )[481,482] .[482,483] name[483,487] ([487,488] string[488,496|489,495]="1000px" )[496,497] ;[497,498] const[500,505] {[506,507] name[508,514] ,[514,515] name[516,525] =[526,527] [[528,529] ][529,530] ,[530,531] name[532,537] ,[537,538] name[539,549] ,[549,550] name[551,560] ,[560,561] name[562,571] }[572,573] =[574,575] name[576,577] .[577,578] this[578,582] .[582,583] name[583,588] ;[588,589] const[591,596] {[597,598] name[599,606] ,[606,607] name[608,618] =[619,620] [[621,622] ][622,623] ,[623,624] name[625,631] ,[631,632] name[633,644] ,[644,645] name[646,656] ,[656,657] name[658,668] }[669,670] =[671,672] this[673,677] .[677,678] name[678,683] ;[683,684] const[686,691] {[692,693] name[696,703] ,[703,704] name[707,713] :[713,714] {[715,716] name[717,727] :[727,728] name[729,736] }[737,738] ,[738,739] name[742,750] ,[750,751] name[754,762] :[762,763] name[764,774] ,[774,775] }[776,777] =[778,779] name[780,785] .[785,786] name[786,791] ;[791,792] end=793
```

## parses: tree

```
Program[0,793] sourceType="module"
  body[0]: ExpressionStatement[0,91]
    expression: MemberExpression[0,91]
      object: CallExpression[0,58]
        callee: MemberExpression[0,56]
          object: Identifier[0,29] name="SomeVeryLongUpperCaseConstant"
          property: Identifier[30,56] name="someVeryLongCallExpression"
      property: Identifier[59,91] name="some_very_long_member_expression"
  body[1]: ExpressionStatement[92,179]
    expression: MemberExpression[92,178] computed
      object: MemberExpression[92,175]
        object: MemberExpression[92,154]
          object: Identifier[92,145] name="weNeedToReachTheEightyCharacterLimitXXXXXXXXXXXXXXXXX"
          property: Identifier[146,154] name="someNode"
        property: Identifier[158,175] name="childrenInAnArray"
      property: Literal[176,177] value=0 raw="0"
  body[2]: ExpressionStatement[180,276]
    expression: MemberExpression[180,275]
      object: Identifier[180,234] name="superSupersuperSupersuperSupersuperSupersuperSuperLong"
      property: Identifier[235,275] name="exampleOfOrderOfGetterAndSetterReordered"
  body[3]: ExpressionStatement[277,376]
    expression: MemberExpression[277,375] computed
      object: MemberExpression[277,372]
        object: Identifier[277,331] name="superSupersuperSupersuperSupersuperSupersuperSuperLong"
        property: Identifier[332,372] name="exampleOfOrderOfGetterAndSetterReordered"
      property: Literal[373,374] value=0 raw="0"
  body[4]: ExpressionStatement[378,498]
    expression: CallExpression[378,497]
      callee: MemberExpression[378,487]
        object: CallExpression[378,482]
          callee: Identifier[378,384] name="expect"
          arguments: MemberExpression[388,480]
            object: MemberExpression[388,467]
              object: MemberExpression[388,461] computed
                object: CallExpression[388,458]
                  callee: MemberExpression[388,444]
                    object: CallExpression[388,421]
                      callee: Identifier[388,399] name="findDOMNode"
                      arguments: CallExpression[400,420]
                        callee: MemberExpression[400,418]
                          object: Identifier[400,409] name="component"
                          property: Identifier[410,418] name="instance"
                    property: Identifier[422,444] name="getElementsByClassName"
                  arguments: MemberExpression[445,457]
                    object: Identifier[445,451] name="styles"
                    property: Identifier[452,457] name="inner"
                property: Literal[459,460] value=0 raw="0"
              property: Identifier[462,467] name="style"
            property: Identifier[468,480] name="paddingRight"
        property: Identifier[483,487] name="toBe"
      arguments: Literal[488,496] value="1000px" raw="'1000px'"
  body[5]: VariableDeclaration[500,589] kind="const"
    declarations: VariableDeclarator[506,588]
      id: ObjectPattern[506,573]
        properties[0]: Property[508,514] shorthand kind="init"
          key: Identifier[508,514] name="course"
          value: Identifier[508,514] name="course"
        properties[1]: Property[516,530] shorthand kind="init"
          key: Identifier[516,525] name="conflicts"
          value: AssignmentPattern[516,530]
            left: Identifier[516,525] name="conflicts"
            right: ArrayExpression[528,530]
        properties[2]: Property[532,537] shorthand kind="init"
          key: Identifier[532,537] name="index"
          value: Identifier[532,537] name="index"
        properties[3]: Property[539,549] shorthand kind="init"
          key: Identifier[539,549] name="scheduleId"
          value: Identifier[539,549] name="scheduleId"
        properties[4]: Property[551,560] shorthand kind="init"
          key: Identifier[551,560] name="studentId"
          value: Identifier[551,560] name="studentId"
        properties[5]: Property[562,571] shorthand kind="init"
          key: Identifier[562,571] name="something"
          value: Identifier[562,571] name="something"
      init: MemberExpression[576,588]
        object: MemberExpression[576,582]
          object: Identifier[576,577] name="a"
          property: Identifier[578,582] name="this"
        property: Identifier[583,588] name="props"
  body[6]: VariableDeclaration[591,684] kind="const"
    declarations: VariableDeclarator[597,683]
      id: ObjectPattern[597,670]
        properties[0]: Property[599,606] shorthand kind="init"
          key: Identifier[599,606] name="course2"
          value: Identifier[599,606] name="course2"
        properties[1]: Property[608,623] shorthand kind="init"
          key: Identifier[608,618] name="conflicts2"
          value: AssignmentPattern[608,623]
            left: Identifier[608,618] name="conflicts2"
            right: ArrayExpression[621,623]
        properties[2]: Property[625,631] shorthand kind="init"
          key: Identifier[625,631] name="index2"
          value: Identifier[625,631] name="index2"
        properties[3]: Property[633,644] shorthand kind="init"
          key: Identifier[633,644] name="scheduleId2"
          value: Identifier[633,644] name="scheduleId2"
        properties[4]: Property[646,656] shorthand kind="init"
          key: Identifier[646,656] name="studentId2"
          value: Identifier[646,656] name="studentId2"
        properties[5]: Property[658,668] shorthand kind="init"
          key: Identifier[658,668] name="something2"
          value: Identifier[658,668] name="something2"
      init: MemberExpression[673,683]
        object: ThisExpression[673,677]
        property: Identifier[678,683] name="props"
  body[7]: VariableDeclaration[686,792] kind="const"
    declarations: VariableDeclarator[692,791]
      id: ObjectPattern[692,777]
        properties[0]: Property[696,703] shorthand kind="init"
          key: Identifier[696,703] name="updated"
          value: Identifier[696,703] name="updated"
        properties[1]: Property[707,738] kind="init"
          key: Identifier[707,713] name="author"
          value: ObjectPattern[715,738]
            properties: Property[717,736] kind="init"
              key: Identifier[717,727] name="identifier"
              value: Identifier[729,736] name="ownerId"
        properties[2]: Property[742,750] shorthand kind="init"
          key: Identifier[742,750] name="location"
          value: Identifier[742,750] name="location"
        properties[3]: Property[754,774] kind="init"
          key: Identifier[754,762] name="category"
          value: Identifier[764,774] name="categories"
      init: MemberExpression[780,791]
        object: Identifier[780,785] name="rawAd"
        property: Identifier[786,791] name="entry"
```

## prints {"mode":"beautify"}: code

```
SomeVeryLongUpperCaseConstant.someVeryLongCallExpression()
  .some_very_long_member_expression;
weNeedToReachTheEightyCharacterLimitXXXXXXXXXXXXXXXXX.someNode
  .childrenInAnArray[0];
superSupersuperSupersuperSupersuperSupersuperSuperLong.exampleOfOrderOfGetterAndSetterReordered;
superSupersuperSupersuperSupersuperSupersuperSuperLong.exampleOfOrderOfGetterAndSetterReordered[
  0
];

expect(
  findDOMNode(component.instance()).getElementsByClassName(styles.inner)[0]
    .style
    .paddingRight
)
  .toBe("1000px");

const { course, conflicts = [], index, scheduleId, studentId, something } =
  a.this.props;

const {
  course2,
  conflicts2 = [],
  index2,
  scheduleId2,
  studentId2,
  something2
} =
  this.props;

const {
  updated,
  author: { identifier: ownerId },
  location,
  category: categories
} =
  rawAd.entry;
```

## prints {"mode":"minify"}: code

```
SomeVeryLongUpperCaseConstant.someVeryLongCallExpression().some_very_long_member_expression;weNeedToReachTheEightyCharacterLimitXXXXXXXXXXXXXXXXX.someNode.childrenInAnArray[0];superSupersuperSupersuperSupersuperSupersuperSuperLong.exampleOfOrderOfGetterAndSetterReordered;superSupersuperSupersuperSupersuperSupersuperSuperLong.exampleOfOrderOfGetterAndSetterReordered[0];expect(findDOMNode(component.instance()).getElementsByClassName(styles.inner)[0].style.paddingRight).toBe("1000px");const{course,conflicts=[],index,scheduleId,studentId,something}=a.this.props;const{course2,conflicts2=[],index2,scheduleId2,studentId2,something2}=this.props;const{updated,author:{identifier:ownerId},location,category:categories}=rawAd.entry;
```

## prints {"mode":"copy"}: code

```
SomeVeryLongUpperCaseConstant.someVeryLongCallExpression().some_very_long_member_expression
weNeedToReachTheEightyCharacterLimitXXXXXXXXXXXXXXXXX.someNode
  .childrenInAnArray[0];
superSupersuperSupersuperSupersuperSupersuperSuperLong.exampleOfOrderOfGetterAndSetterReordered;
superSupersuperSupersuperSupersuperSupersuperSuperLong.exampleOfOrderOfGetterAndSetterReordered[0];

expect(
  findDOMNode(component.instance()).getElementsByClassName(styles.inner)[0].style.paddingRight
).toBe('1000px');

const { course, conflicts = [], index, scheduleId, studentId, something } = a.this.props;

const { course2, conflicts2 = [], index2, scheduleId2, studentId2, something2 } = this.props;

const {
  updated,
  author: { identifier: ownerId },
  location,
  category: categories,
} = rawAd.entry;

```

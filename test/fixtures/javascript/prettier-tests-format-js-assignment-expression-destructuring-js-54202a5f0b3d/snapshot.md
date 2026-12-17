## tokenizes: tokens

```
name[0,3] {[4,5] name[8,14] :[14,15] name[16,28] ,[28,29] name[32,36] :[36,37] name[38,48] ,[48,49] name[52,57] :[57,58] name[59,70] ,[70,71] name[74,77] :[77,78] name[79,88] ,[88,89] }[90,91] =[92,93] name[94,112] ==/!=/===/!==[113,115] null[116,120] ?[121,122] name[123,141] :[142,143] name[144,162] ([162,163] )[163,164] ;[164,165] const[167,172] {[173,174] name[175,194] :[194,195] name[196,218] ,[218,219] name[220,239] :[239,240] name[241,264] ,[264,265] name[266,285] :[285,286] name[287,310] ,[310,311] name[312,331] :[331,332] name[333,356] ,[356,357] }[364,365] =[366,367] name[368,371] ||[372,374] {[375,376] }[376,377] ;[377,378] ([380,381] {[381,382] name[383,387] :[387,388] name[389,397] =[398,399] string[400,409|401,408]="default" }[410,411] =[412,413] {[414,415] name[416,420] :[420,421] string[422,431|423,430]="propval" }[432,433] )[433,434] ;[434,435] end=436
```

## parses: tree

```
Program[0,436] sourceType="module"
  body[0]: VariableDeclaration[0,165] kind="let"
    declarations: VariableDeclarator[4,164]
      id: ObjectPattern[4,91]
        properties[0]: Property[8,28] kind="init"
          key: Identifier[8,14] name="bottom"
          value: Identifier[16,28] name="offsetBottom"
        properties[1]: Property[32,48] kind="init"
          key: Identifier[32,36] name="left"
          value: Identifier[38,48] name="offsetLeft"
        properties[2]: Property[52,70] kind="init"
          key: Identifier[52,57] name="right"
          value: Identifier[59,70] name="offsetRight"
        properties[3]: Property[74,88] kind="init"
          key: Identifier[74,77] name="top"
          value: Identifier[79,88] name="offsetTop"
      init: ConditionalExpression[94,164]
        test: BinaryExpression[94,120] operator="=="
          left: Identifier[94,112] name="getPressRectOffset"
          right: Literal[116,120] raw="null"
        consequent: Identifier[123,141] name="DEFAULT_PRESS_RECT"
        alternate: CallExpression[144,164]
          callee: Identifier[144,162] name="getPressRectOffset"
  body[1]: VariableDeclaration[167,378] kind="const"
    declarations: VariableDeclarator[173,377]
      id: ObjectPattern[173,365]
        properties[0]: Property[175,218] kind="init"
          key: Identifier[175,194] name="accessibilityModule"
          value: Identifier[196,218] name="FooAccessibilityModule"
        properties[1]: Property[220,264] kind="init"
          key: Identifier[220,239] name="accessibilityModule"
          value: Identifier[241,264] name="FooAccessibilityModule2"
        properties[2]: Property[266,310] kind="init"
          key: Identifier[266,285] name="accessibilityModule"
          value: Identifier[287,310] name="FooAccessibilityModule3"
        properties[3]: Property[312,356] kind="init"
          key: Identifier[312,331] name="accessibilityModule"
          value: Identifier[333,356] name="FooAccessibilityModule4"
      init: LogicalExpression[368,377] operator="||"
        left: Identifier[368,371] name="foo"
        right: ObjectExpression[375,377]
  body[2]: ExpressionStatement[380,435]
    expression: AssignmentExpression[381,433] operator="="
      left: ObjectPattern[381,411]
        properties: Property[383,409] kind="init"
          key: Identifier[383,387] name="prop"
          value: AssignmentPattern[389,409]
            left: Identifier[389,397] name="toAssign"
            right: Literal[400,409] value="default" raw="\"default\""
      right: ObjectExpression[414,433]
        properties: Property[416,431] kind="init"
          key: Identifier[416,420] name="prop"
          value: Literal[422,431] value="propval" raw="\"propval\""
```

## prints {"mode":"beautify"}: code

```
let {
  bottom: offsetBottom,
  left: offsetLeft,
  right: offsetRight,
  top: offsetTop
} =
  getPressRectOffset == null ? DEFAULT_PRESS_RECT : getPressRectOffset();

const {
  accessibilityModule: FooAccessibilityModule,
  accessibilityModule: FooAccessibilityModule2,
  accessibilityModule: FooAccessibilityModule3,
  accessibilityModule: FooAccessibilityModule4
} =
  foo || {};

({ prop: toAssign = "default" } = { prop: "propval" });
```

## prints {"mode":"minify"}: code

```
let{bottom:offsetBottom,left:offsetLeft,right:offsetRight,top:offsetTop}=getPressRectOffset==null?DEFAULT_PRESS_RECT:getPressRectOffset();const{accessibilityModule:FooAccessibilityModule,accessibilityModule:FooAccessibilityModule2,accessibilityModule:FooAccessibilityModule3,accessibilityModule:FooAccessibilityModule4}=foo||{};({prop:toAssign="default"}={prop:"propval"});
```

## prints {"mode":"copy"}: code

```
let {
  bottom: offsetBottom,
  left: offsetLeft,
  right: offsetRight,
  top: offsetTop,
} = getPressRectOffset == null ? DEFAULT_PRESS_RECT : getPressRectOffset();

const { accessibilityModule: FooAccessibilityModule, accessibilityModule: FooAccessibilityModule2, accessibilityModule: FooAccessibilityModule3, accessibilityModule: FooAccessibilityModule4,
      } = foo || {};

({ prop: toAssign = "default" } = { prop: "propval" });

```

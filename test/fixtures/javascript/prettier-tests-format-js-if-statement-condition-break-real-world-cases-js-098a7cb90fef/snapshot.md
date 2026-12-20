## tokenizes: tokens

```
{[0,1] {[1,2] if[3,5] ([6,7] !/~[7,8] name[8,47] ([47,48] {[48,49] name[50,54] :[54,55] name[56,63] ,[63,64] name[64,71] ,[71,72] }[72,73] )[73,74] )[74,75] {[76,77] }[84,85] if[86,88] ([89,90] !/~[90,91] name[91,115] ([115,116] name[116,122] ,[122,123] name[124,128] ,[128,129] name[130,134] ,[134,135] name[136,148] ,[148,149] name[150,159] )[159,160] )[160,161] {[162,163] }[163,164] }[165,166] }[166,167] if[168,170] ([171,172] !/~[181,182] [[182,183] name[194,208] .[208,209] name[209,232] ,[232,233] name[244,258] .[258,259] name[259,278] ,[278,279] name[290,304] .[304,305] name[305,323] ,[323,324] ][333,334] .[334,335] name[335,343] ([343,344] name[344,355] .[355,356] name[356,360] )[360,361] )[368,369] ;[369,370] if[373,375] ([376,377] !/~[388,389] name[389,416] .[429,430] name[430,433] ([433,434] name[434,435] =>[436,438] name[439,440] .[440,441] name[441,451] ([451,452] string[452,455|453,454]=" " ,[455,456] string[457,459|458,458]="" )[459,460] )[460,461] .[474,475] name[475,483] ([483,484] name[484,502] )[502,503] )[512,513] {[514,515] }[515,516] if[518,520] ([520,521] name[521,524] )[524,525] {[526,527] comment[528,530|530,530|528,530]// }[531,532] else[532,536] if[537,539] ([540,541] !/~[550,551] ([551,552] name[552,553] ==/!=/===/!==[554,557] num[558,559] ?[560,561] name[562,583] :[584,585] name[586,602] )[602,603] .[603,604] name[604,608] ([608,609] name[609,613] )[613,614] )[621,622] {[623,624] }[624,625] if[626,628] ([629,630] !/~[630,631] name[631,649] ([649,650] name[655,658] ,[658,659] name[664,668] .[668,669] name[669,678] [[678,679] num[679,680] ][680,681] ,[681,682] name[687,693] ,[693,694] true[699,703] comment[704,724|706,722|704,706]/* ,[724,725] )[728,729] )[729,730] {[731,732] }[732,733] if[734,736] ([737,738] name[738,756] ([756,757] name[762,765] ,[765,766] name[771,775] .[775,776] name[776,785] [[785,786] num[786,787] ][787,788] ,[788,789] name[794,800] ,[800,801] true[806,810] comment[811,831|813,829|811,813]/* ,[831,832] )[835,836] )[836,837] {[838,839] }[839,840] end=841
```

## parses: tree

```
Program[0,841] sourceType="module"
  body[0]: BlockStatement[0,167]
    body: BlockStatement[1,166]
      body[0]: IfStatement[3,85]
        test: UnaryExpression[7,74] prefix operator="!"
          argument: CallExpression[8,74]
            callee: Identifier[8,47] name="doesImmediatelyReturnFunctionExpression"
            arguments: ObjectExpression[48,73]
              properties[0]: Property[50,63] kind="init"
                key: Identifier[50,54] name="node"
                value: Identifier[56,63] name="current"
              properties[1]: Property[64,71] shorthand kind="init"
                key: Identifier[64,71] name="returns"
                value: Identifier[64,71] name="returns"
        consequent: BlockStatement[76,85]
      body[1]: IfStatement[86,164]
        test: UnaryExpression[90,160] prefix operator="!"
          argument: CallExpression[91,160]
            callee: Identifier[91,115] name="validatePredefinedFormat"
            arguments[0]: Identifier[116,122] name="config"
            arguments[1]: Identifier[124,128] name="name"
            arguments[2]: Identifier[130,134] name="node"
            arguments[3]: Identifier[136,148] name="originalName"
            arguments[4]: Identifier[150,159] name="modifiers"
        consequent: BlockStatement[162,164]
  body[1]: IfStatement[168,370]
    test: UnaryExpression[181,361] prefix operator="!"
      argument: CallExpression[182,361]
        callee: MemberExpression[182,343]
          object: ArrayExpression[182,334]
            elements[0]: MemberExpression[194,232]
              object: Identifier[194,208] name="AST_NODE_TYPES"
              property: Identifier[209,232] name="ArrowFunctionExpression"
            elements[1]: MemberExpression[244,278]
              object: Identifier[244,258] name="AST_NODE_TYPES"
              property: Identifier[259,278] name="FunctionDeclaration"
            elements[2]: MemberExpression[290,323]
              object: Identifier[290,304] name="AST_NODE_TYPES"
              property: Identifier[305,323] name="FunctionExpression"
          property: Identifier[335,343] name="includes"
        arguments: MemberExpression[344,360]
          object: Identifier[344,355] name="blockParent"
          property: Identifier[356,360] name="type"
    consequent: EmptyStatement[369,370]
  body[2]: IfStatement[373,516]
    test: UnaryExpression[388,503] prefix operator="!"
      argument: CallExpression[389,503]
        callee: MemberExpression[389,483]
          object: CallExpression[389,461]
            callee: MemberExpression[389,433]
              object: Identifier[389,416] name="allowInGenericTypeArguments"
              property: Identifier[430,433] name="map"
            arguments: ArrowFunctionExpression[434,460] expression
              params: Identifier[434,435] name="s"
              body: CallExpression[439,460]
                callee: MemberExpression[439,451]
                  object: Identifier[439,440] name="s"
                  property: Identifier[441,451] name="replaceAll"
                arguments[0]: Literal[452,455] value=" " raw="' '"
                arguments[1]: Literal[457,459] raw="''"
          property: Identifier[475,483] name="includes"
        arguments: Identifier[484,502] name="fullyQualifiedName"
    consequent: BlockStatement[514,516]
  body[3]: IfStatement[518,625]
    test: Identifier[521,524] name="foo"
    consequent: BlockStatement[526,532]
    alternate: IfStatement[537,625]
      test: UnaryExpression[550,614] prefix operator="!"
        argument: CallExpression[551,614]
          callee: MemberExpression[551,608]
            object: ConditionalExpression[552,602]
              test: BinaryExpression[552,559] operator="==="
                left: Identifier[552,553] name="i"
                right: Literal[558,559] value=0 raw="0"
              consequent: Identifier[562,583] name="validFirstIdentCharRE"
              alternate: Identifier[586,602] name="validIdentCharRE"
            property: Identifier[604,608] name="test"
          arguments: Identifier[609,613] name="char"
      consequent: BlockStatement[623,625]
  body[4]: IfStatement[626,733]
    test: UnaryExpression[630,729] prefix operator="!"
      argument: CallExpression[631,729]
        callee: Identifier[631,649] name="processDefineProps"
        arguments[0]: Identifier[655,658] name="ctx"
        arguments[1]: MemberExpression[664,681] computed
          object: MemberExpression[664,678]
            object: Identifier[664,668] name="node"
            property: Identifier[669,678] name="arguments"
          property: Literal[679,680] value=0 raw="0"
        arguments[2]: Identifier[687,693] name="declId"
        arguments[3]: Literal[699,703] value=true raw="true"
    consequent: BlockStatement[731,733]
  body[5]: IfStatement[734,840]
    test: CallExpression[738,836]
      callee: Identifier[738,756] name="processDefineProps"
      arguments[0]: Identifier[762,765] name="ctx"
      arguments[1]: MemberExpression[771,788] computed
        object: MemberExpression[771,785]
          object: Identifier[771,775] name="node"
          property: Identifier[776,785] name="arguments"
        property: Literal[786,787] value=0 raw="0"
      arguments[2]: Identifier[794,800] name="declId"
      arguments[3]: Literal[806,810] value=true raw="true"
    consequent: BlockStatement[838,840]
```

## prints {"mode":"beautify"}: code

```
{
  {
    if (
      !doesImmediatelyReturnFunctionExpression({
        node: current,
        returns: returns,
      })
    ) {}
    if (
      !validatePredefinedFormat(config, name, node, originalName, modifiers)
    ) {}
  }
}
if (
  ![
    AST_NODE_TYPES.ArrowFunctionExpression,
    AST_NODE_TYPES.FunctionDeclaration,
    AST_NODE_TYPES.FunctionExpression
  ].includes(blockParent.type)
) ;
if (
  !allowInGenericTypeArguments.map((s) => s.replaceAll(" ", "")).includes(
    fullyQualifiedName
  )
) {}

if (foo) {} else if (
  !(i === 0 ? validFirstIdentCharRE : validIdentCharRE).test(char)
) {}
if (!processDefineProps(ctx, node.arguments[0], declId, true)) {}
if (processDefineProps(ctx, node.arguments[0], declId, true)) {}
```

## prints {"mode":"minify"}: code

```
{{if(!doesImmediatelyReturnFunctionExpression({node:current,returns:returns})){}if(!validatePredefinedFormat(config,name,node,originalName,modifiers)){}}}if(![AST_NODE_TYPES.ArrowFunctionExpression,AST_NODE_TYPES.FunctionDeclaration,AST_NODE_TYPES.FunctionExpression].includes(blockParent.type));if(!allowInGenericTypeArguments.map(s=>s.replaceAll(" ","")).includes(fullyQualifiedName)){}if(foo){}else if(!(i===0?validFirstIdentCharRE:validIdentCharRE).test(char)){}if(!processDefineProps(ctx,node.arguments[0],declId,true)){}if(processDefineProps(ctx,node.arguments[0],declId,true)){}
```

## prints {"mode":"copy"}: code

```
{{
if (!doesImmediatelyReturnFunctionExpression({ node: current,returns,})) {
      }
if (!validatePredefinedFormat(config, name, node, originalName, modifiers)) {}
}}
if (
        ![
          AST_NODE_TYPES.ArrowFunctionExpression,
          AST_NODE_TYPES.FunctionDeclaration,
          AST_NODE_TYPES.FunctionExpression,
        ].includes(blockParent.type)
      );
  if (
          !allowInGenericTypeArguments
            .map(s => s.replaceAll(' ', ''))
            .includes(fullyQualifiedName)
        ) {}

if(foo) {
//
}else if (
        !(i === 0 ? validFirstIdentCharRE : validIdentCharRE).test(char)
      ) {}
if (!processDefineProps(
    ctx,
    node.arguments[0],
    declId,
    true /* isWithDefaults */,
  )) {}
if (processDefineProps(
    ctx,
    node.arguments[0],
    declId,
    true /* isWithDefaults */,
  )) {}

```

## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] {[15,16] name[19,22] :[22,23] string[24,42|25,41]="#7724 and #12653" comment[45,130|47,128|45,47]/* comment[130,161|132,159|130,132]/* }[162,163] ;[163,164] comment[166,249|168,247|166,168]/* comment[249,297|251,295|249,251]/* function[298,306] name[307,312] ([312,313] name[313,317] ,[317,318] name[319,324] )[324,325] {[326,327] if[330,332] ([333,334] name[334,343] .[343,344] name[344,350] ==/!=/===/!==[351,354] num[355,356] )[356,357] {[358,359] return[364,370] new[371,374] name[375,388] ([388,389] name[389,393] ,[393,394] name[395,400] )[400,401] ;[401,402] }[405,406] else[407,411] {[412,413] return[418,424] new[425,428] name[429,434] ([434,435] name[435,439] )[439,440] ;[440,441] }[444,445] }[446,447] comment[449,483|451,481|449,451]/* comment[483,517|485,515|483,485]/* comment[517,551|519,549|517,519]/* end=552
```

## parses: tree

```
Program[0,552] sourceType="module"
  body[0]: VariableDeclaration[0,164] kind="const"
    declarations: VariableDeclarator[6,163]
      id: Identifier[6,12] name="issues"
      init: ObjectExpression[15,163]
        properties: Property[19,42] kind="init"
          key: Identifier[19,22] name="see"
          value: Literal[24,42] value="#7724 and #12653" raw="\"#7724 and #12653\""
  body[1]: FunctionDeclaration[298,447]
    id: Identifier[307,312] name="value"
    params[0]: Identifier[313,317] name="type"
    params[1]: Identifier[319,324] name="value"
    body: BlockStatement[326,447]
      body: IfStatement[330,445]
        test: BinaryExpression[334,356] operator="==="
          left: MemberExpression[334,350]
            object: Identifier[334,343] name="arguments"
            property: Identifier[344,350] name="length"
          right: Literal[355,356] value=2 raw="2"
        consequent: BlockStatement[358,406]
          body: ReturnStatement[364,402]
            argument: NewExpression[371,401]
              callee: Identifier[375,388] name="ConcreteValue"
              arguments[0]: Identifier[389,393] name="type"
              arguments[1]: Identifier[395,400] name="value"
        alternate: BlockStatement[412,445]
          body: ReturnStatement[418,441]
            argument: NewExpression[425,440]
              callee: Identifier[429,434] name="Value"
              arguments: Identifier[435,439] name="type"
```

## prints {"mode":"beautify"}: code

```
const issues = {
  see: "#7724 and #12653",
};
function value(type, value) {
  if (arguments.length === 2) {
    return new ConcreteValue(type, value);
  } else {
    return new Value(type);
  }
}
```

## prints {"mode":"minify"}: code

```
const issues={see:"#7724 and #12653"};function value(type,value){if(arguments.length===2){return new ConcreteValue(type,value)}else{return new Value(type)}}
```

## prints {"mode":"copy"}: code

```
const issues = {
  see: "#7724 and #12653"
  /** Trailing comment 1 (not nestled as both comments should be multiline for that) *//**
  * Trailing comment 2
  */
};

/**
 * @template T
 * @param {Type} type
 * @param {T} value
 * @return {Value}
 *//**
 * @param {Type} type
 * @return {Value}
 */
function value(type, value) {
  if (arguments.length === 2) {
    return new ConcreteValue(type, value);
  } else {
    return new Value(type);
  }
}

/** Trailing nestled comment 1
 *//** Trailing nestled comment 2
 *//** Trailing nestled comment 3
 */

```

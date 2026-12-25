## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[22,23] if[23,25] ([25,26] name[26,31] ==/!=/===/!==[31,34] num[34,35] )[35,36] return[36,42] null[43,47] ;[47,48] name[48,51] name[52,58] ;[58,59] if[59,61] ([61,62] name[62,67] </>/<=/>=[67,68] num[68,69] )[69,70] name[70,76] =[76,77] num[77,78] ;[78,79] else[79,83] name[84,90] =[90,91] num[91,92] ;[92,93] return[93,99] name[100,106] }[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body: FunctionDeclaration[0,107]
    id: Identifier[9,15] name="choose"
    params: Identifier[16,21] name="value"
    body: BlockStatement[22,107]
      body[0]: IfStatement[23,48]
        test: BinaryExpression[26,35] operator="==="
          left: Identifier[26,31] name="value"
          right: Literal[34,35] value=0 raw="0"
        consequent: ReturnStatement[36,48]
          argument: Literal[43,47] raw="null"
      body[1]: VariableDeclaration[48,59] kind="let"
        declarations: VariableDeclarator[52,58]
          id: Identifier[52,58] name="result"
      body[2]: IfStatement[59,93]
        test: BinaryExpression[62,69] operator=">"
          left: Identifier[62,67] name="value"
          right: Literal[68,69] value=2 raw="2"
        consequent: ExpressionStatement[70,79]
          expression: AssignmentExpression[70,78] operator="="
            left: Identifier[70,76] name="result"
            right: Literal[77,78] value=4 raw="4"
        alternate: ExpressionStatement[84,93]
          expression: AssignmentExpression[84,92] operator="="
            left: Identifier[84,90] name="result"
            right: Literal[91,92] value=5 raw="5"
      body[3]: ReturnStatement[93,106]
        argument: Identifier[100,106] name="result"
```

## prints {"mode":"beautify"}: code

```
function choose(value) {
  if (value === 0) return null;
  let result;
  if (value > 2) result = 4; else result = 5;
  return result;
}
```

## prints {"mode":"minify"}: code

```
function choose(value){if(value===0)return null;let result;if(value>2)result=4;else result=5;return result}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
function choose(value){return value===0?null:value>2?4:5}
```

## prints {"mode":"copy"}: code

```
function choose(value){if(value===0)return null;let result;if(value>2)result=4;else result=5;return result}

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false}: code

```
function choose(value){return value===0?null:value>2?4:5}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"map":true}: code

```
function choose(value){return value===0?null:value>2?4:5}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 choose( <- 1:9 choose
1:16 value){ <- 1:16 value
1:23 return  <- 1:23
1:30 value=== <- 1:26 value
1:38 0? <- 1:34
1:40 null: <- 1:43
1:45 value> <- 1:62 value
1:51 2? <- 1:68
1:53 4: <- 1:77
1:55 5} <- 1:91
```

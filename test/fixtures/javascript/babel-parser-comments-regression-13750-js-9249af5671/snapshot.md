## tokenizes: tokens

```
if[0,2] ([3,4] name[4,8] [[8,9] num[9,10] ][10,11] ==/!=/===/!==[12,15] num[16,17] ||[19,21] comment[22,48|24,46|22,24]/* ([49,50] name[50,54] [[54,55] num[55,56] ][56,57] ==/!=/===/!==[58,61] num[62,63] ||[65,67] name[68,72] [[72,73] num[73,74] ][74,75] ==/!=/===/!==[76,79] num[80,81] )[81,82] )[82,83] {[84,85] name[88,94] =[95,96] name[97,101] [[101,102] num[102,103] ][103,104] +/-[105,106] num[107,109] ;[109,110] }[111,112] else[113,117] {[118,119] name[122,128] =[129,130] num[131,133] ;[133,134] }[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body: IfStatement[0,136]
    test: LogicalExpression[4,82] operator="||"
      left: BinaryExpression[4,17] operator="==="
        left: MemberExpression[4,11] computed
          object: Identifier[4,8] name="args"
          property: Literal[9,10] value=0 raw="0"
        right: Literal[16,17] value=1 raw="1"
      right: LogicalExpression[50,81] operator="||"
        left: BinaryExpression[50,63] operator="==="
          left: MemberExpression[50,57] computed
            object: Identifier[50,54] name="args"
            property: Literal[55,56] value=0 raw="0"
          right: Literal[62,63] value=2 raw="2"
        right: BinaryExpression[68,81] operator="==="
          left: MemberExpression[68,75] computed
            object: Identifier[68,72] name="args"
            property: Literal[73,74] value=0 raw="0"
          right: Literal[80,81] value=3 raw="3"
    consequent: BlockStatement[84,112]
      body: ExpressionStatement[88,110]
        expression: AssignmentExpression[88,109] operator="="
          left: Identifier[88,94] name="output"
          right: BinaryExpression[97,109] operator="+"
            left: MemberExpression[97,104] computed
              object: Identifier[97,101] name="args"
              property: Literal[102,103] value=0 raw="0"
            right: Literal[107,109] value=10 raw="10"
    alternate: BlockStatement[118,136]
      body: ExpressionStatement[122,134]
        expression: AssignmentExpression[122,133] operator="="
          left: Identifier[122,128] name="output"
          right: Literal[131,133] value=20 raw="20"
```

## prints {"mode":"beautify"}: code

```
if (args[0] === 1 || (args[0] === 2 || args[0] === 3)) {
  output = args[0] + 10;
} else {
  output = 20;
}
```

## prints {"mode":"minify"}: code

```
if(args[0]===1||(args[0]===2||args[0]===3)){output=args[0]+10}else{output=20}
```

## prints {"mode":"copy"}: code

```
if (args[0] === 1  || /* istanbul ignore next */ (args[0] === 2  || args[0] === 3)) {
  output = args[0] + 10;
} else {
  output = 20;
}

```

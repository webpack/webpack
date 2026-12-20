## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,18] )[18,19] {[19,20] name[20,24] ([24,25] string[25,27|26,26]="" )[27,28] ;[28,29] name[29,36] .[36,37] name[37,40] ([40,41] num[41,46]=null ,[46,47] +/-[47,48] num[48,53]=null ,[53,54] num[54,59]=null +/-[59,60] string[60,62|61,61]="" ,[62,63] {[63,64] num[64,69]=null :[69,70] num[70,71] }[71,72] [[72,73] num[73,74] /[74,75] num[75,76] ][76,77] ,[77,78] {[78,79] [[79,80] num[80,85]=null ][85,86] :[86,87] num[87,88] }[88,89] [[89,90] num[90,91] /[91,92] num[92,93] ][93,94] ,[94,95] delete[95,101] num[102,107]=null ,[107,108] new[108,111] class[112,117] {[117,118] [[118,119] num[119,124]=null ][124,125] =[125,126] num[126,131]=null }[131,132] [[132,133] num[133,134] /[134,135] num[135,136] ][136,137] )[137,138] }[138,139] )[139,140] ([140,141] num[141,142] )[142,143] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body: ExpressionStatement[0,143]
    expression: CallExpression[0,143]
      callee: FunctionExpression[1,139]
        params: Identifier[10,18] name="Infinity"
        body: BlockStatement[19,139]
          body[0]: ExpressionStatement[20,29]
            expression: CallExpression[20,28]
              callee: Identifier[20,24] name="eval"
              arguments: Literal[25,27] raw="\"\""
          body[1]: ExpressionStatement[29,138]
            expression: CallExpression[29,138]
              callee: MemberExpression[29,40]
                object: Identifier[29,36] name="console"
                property: Identifier[37,40] name="log"
              arguments[0]: Literal[41,46] value=null raw="1e400"
              arguments[1]: UnaryExpression[47,53] prefix operator="-"
                argument: Literal[48,53] value=null raw="1e400"
              arguments[2]: BinaryExpression[54,62] operator="+"
                left: Literal[54,59] value=null raw="1e400"
                right: Literal[60,62] raw="\"\""
              arguments[3]: MemberExpression[63,77] computed
                object: ObjectExpression[63,72]
                  properties: Property[64,71] kind="init"
                    key: Literal[64,69] value=null raw="1e400"
                    value: Literal[70,71] value=1 raw="1"
                property: BinaryExpression[73,76] operator="/"
                  left: Literal[73,74] value=1 raw="1"
                  right: Literal[75,76] value=0 raw="0"
              arguments[4]: MemberExpression[78,94] computed
                object: ObjectExpression[78,89]
                  properties: Property[79,88] computed kind="init"
                    key: Literal[80,85] value=null raw="1e400"
                    value: Literal[87,88] value=2 raw="2"
                property: BinaryExpression[90,93] operator="/"
                  left: Literal[90,91] value=1 raw="1"
                  right: Literal[92,93] value=0 raw="0"
              arguments[5]: UnaryExpression[95,107] prefix operator="delete"
                argument: Literal[102,107] value=null raw="1e400"
              arguments[6]: NewExpression[108,137]
                callee: MemberExpression[112,137] computed
                  object: ClassExpression[112,132]
                    body: ClassBody[117,132]
                      body: PropertyDefinition[118,131] computed
                        key: Literal[119,124] value=null raw="1e400"
                        value: Literal[126,131] value=null raw="1e400"
                  property: BinaryExpression[133,136] operator="/"
                    left: Literal[133,134] value=1 raw="1"
                    right: Literal[135,136] value=0 raw="0"
      arguments: Literal[141,142] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
(
  function (Infinity) {
    eval("");
    console.log(
      1 / 0,
      -1 / 0,
      1 / 0 + "",
      { Infinity: 1 }[1 / 0],
      { [1 / 0]: 2 }[1 / 0],
      delete (1 / 0),
      new class {
        [1 / 0]=1 / 0;
      }[1 / 0]()
    );
  }
)(5);
```

## prints {"mode":"minify"}: code

```
(function(Infinity){eval("");console.log(1/0,-1/0,1/0+"",{Infinity:1}[1/0],{[1/0]:2}[1/0],delete(1/0),new class{[1/0]=1/0}[1/0])})(5);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(Infinity){eval(""),console.log(1/0,-1/0,1/0+"",{Infinity:1}[1/0],2,delete(1/0),new class{[1/0]=1/0}[1/0])}(5);
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
(function(Infinity){eval("");console.log(1/0,-1/0,1/0+"",{Infinity:1}[1/0],{[1/0]:2}[1/0],delete(1/0),new class{[1/0]=1/0}[1/0])})(5);
```

## prints {"mode":"copy"}: code

```
(function(Infinity){eval("");console.log(1e400,-1e400,1e400+"",{1e400:1}[1/0],{[1e400]:2}[1/0],delete 1e400,new class{[1e400]=1e400}[1/0])})(5)
```

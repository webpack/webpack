## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] ,[22,23] name[24,28] ,[28,29] name[30,35] )[35,36] {[37,38] name[40,47] .[47,48] name[48,51] ([51,52] name[55,60] ==/!=/===/!==[61,64] ([65,66] name[66,70] ?[71,72] name[73,78] :[79,80] name[81,86] )[86,87] ,[87,88] name[91,96] ==/!=/===/!==[97,100] ([101,102] name[102,106] ?[107,108] name[109,114] :[115,116] name[117,122] )[122,123] ,[123,124] ([127,128] name[128,132] ?[133,134] name[135,140] :[141,142] name[143,148] )[148,149] ==/!=/===/!==[150,153] name[154,159] ,[159,160] name[163,168] ==/!=/===/!==[169,172] ([173,174] name[174,178] ?[179,180] name[181,186] :[187,188] name[189,194] )[194,195] ,[195,196] name[199,204] ==/!=/===/!==[205,208] ([209,210] name[210,214] ?[215,216] name[217,222] :[223,224] name[225,230] )[230,231] )[233,234] ;[234,235] }[236,237] name[238,245] ([245,246] num[246,247] ,[247,248] num[249,250] ,[250,251] num[252,253] )[253,254] ;[254,255] name[256,263] ([263,264] num[264,265] ,[265,266] true[267,271] ,[271,272] num[273,274] )[274,275] ;[275,276] name[277,284] ([284,285] num[285,286] ,[286,287] null[288,292] ,[292,293] string[294,297|295,296]="1" )[297,298] ;[298,299] name[300,307] ([307,308] name[308,311] )[311,312] ;[312,313] name[314,321] ([321,322] name[322,325] ,[325,326] string[327,333|328,332]="test" )[333,334] ;[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body[0]: FunctionDeclaration[0,237]
    id: Identifier[9,16] name="compare"
    params[0]: Identifier[17,22] name="value"
    params[1]: Identifier[24,28] name="test"
    params[2]: Identifier[30,35] name="other"
    body: BlockStatement[37,237]
      body: ExpressionStatement[40,235]
        expression: CallExpression[40,234]
          callee: MemberExpression[40,51]
            object: Identifier[40,47] name="console"
            property: Identifier[48,51] name="log"
          arguments[0]: BinaryExpression[55,87] operator="==="
            left: Identifier[55,60] name="value"
            right: ConditionalExpression[66,86]
              test: Identifier[66,70] name="test"
              consequent: Identifier[73,78] name="value"
              alternate: Identifier[81,86] name="value"
          arguments[1]: BinaryExpression[91,123] operator="!=="
            left: Identifier[91,96] name="value"
            right: ConditionalExpression[102,122]
              test: Identifier[102,106] name="test"
              consequent: Identifier[109,114] name="value"
              alternate: Identifier[117,122] name="value"
          arguments[2]: BinaryExpression[127,159] operator="==="
            left: ConditionalExpression[128,148]
              test: Identifier[128,132] name="test"
              consequent: Identifier[135,140] name="value"
              alternate: Identifier[143,148] name="value"
            right: Identifier[154,159] name="value"
          arguments[3]: BinaryExpression[163,195] operator="==="
            left: Identifier[163,168] name="value"
            right: ConditionalExpression[174,194]
              test: Identifier[174,178] name="test"
              consequent: Identifier[181,186] name="value"
              alternate: Identifier[189,194] name="other"
          arguments[4]: BinaryExpression[199,231] operator="!=="
            left: Identifier[199,204] name="value"
            right: ConditionalExpression[210,230]
              test: Identifier[210,214] name="test"
              consequent: Identifier[217,222] name="value"
              alternate: Identifier[225,230] name="other"
  body[1]: ExpressionStatement[238,255]
    expression: CallExpression[238,254]
      callee: Identifier[238,245] name="compare"
      arguments[0]: Literal[246,247] value=0 raw="0"
      arguments[1]: Literal[249,250] value=0 raw="0"
      arguments[2]: Literal[252,253] value=0 raw="0"
  body[2]: ExpressionStatement[256,276]
    expression: CallExpression[256,275]
      callee: Identifier[256,263] name="compare"
      arguments[0]: Literal[264,265] value=0 raw="0"
      arguments[1]: Literal[267,271] value=true raw="true"
      arguments[2]: Literal[273,274] value=0 raw="0"
  body[3]: ExpressionStatement[277,299]
    expression: CallExpression[277,298]
      callee: Identifier[277,284] name="compare"
      arguments[0]: Literal[285,286] value=1 raw="1"
      arguments[1]: Literal[288,292] raw="null"
      arguments[2]: Literal[294,297] value="1" raw="\"1\""
  body[4]: ExpressionStatement[300,313]
    expression: CallExpression[300,312]
      callee: Identifier[300,307] name="compare"
      arguments: Identifier[308,311] name="NaN"
  body[5]: ExpressionStatement[314,335]
    expression: CallExpression[314,334]
      callee: Identifier[314,321] name="compare"
      arguments[0]: Identifier[322,325] name="NaN"
      arguments[1]: Literal[327,333] value="test" raw="\"test\""
```

## prints {"mode":"beautify"}: code

```
function compare(value, test, other) {
  console.log(
    value === (test ? value : value),
    value !== (test ? value : value),
    (test ? value : value) === value,
    value === (test ? value : other),
    value !== (test ? value : other)
  );
}
compare(0, 0, 0);
compare(0, true, 0);
compare(1, null, "1");
compare(NaN);
compare(NaN, "test");
```

## prints {"mode":"minify"}: code

```
function compare(value,test,other){console.log(value===(test?value:value),value!==(test?value:value),(test?value:value)===value,value===(test?value:other),value!==(test?value:other))}compare(0,0,0);compare(0,true,0);compare(1,null,"1");compare(NaN);compare(NaN,"test");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function compare(value,test,other){console.log(value==value,value!=value,value==value,value===(test?value:other),value!==(test?value:other))}compare(0,0,0),compare(0,!0,0),compare(1,null,"1"),compare(NaN),compare(NaN,"test");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function compare(value,test,other){console.log(value==value,value!=value,value==value,value===(test?value:other),value!==(test?value:other))}compare(0,0,0),compare(0,!0,0),compare(1,null,"1"),compare(NaN),compare(NaN,"test");
```

## prints {"mode":"copy"}: code

```
function compare(value, test, other) {
	console.log(
		value === (test ? value : value),
		value !== (test ? value : value),
		(test ? value : value) === value,
		value === (test ? value : other),
		value !== (test ? value : other)
	);
}
compare(0, 0, 0);
compare(0, true, 0);
compare(1, null, "1");
compare(NaN);
compare(NaN, "test");

```

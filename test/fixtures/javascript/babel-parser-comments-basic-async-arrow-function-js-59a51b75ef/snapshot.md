## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* name[8,13] comment[14,21|16,19|14,16]/* ([22,23] comment[23,30|25,28|23,25]/* )[30,31] comment[32,39|34,37|32,34]/* =>[39,41] name[41,42] ;[42,43] comment[45,52|47,50|45,47]/* name[53,58] comment[59,66|61,64|59,61]/* ([67,68] comment[68,75|70,73|68,70]/* name[75,76] comment[76,83|78,81|76,78]/* )[83,84] comment[85,92|87,90|85,87]/* =>[93,95] comment[96,103|98,101|96,98]/* {[104,105] }[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: ExpressionStatement[8,43]
    expression: ArrowFunctionExpression[8,42] expression async
      body: Identifier[41,42] name="x"
  body[1]: ExpressionStatement[53,106]
    expression: ArrowFunctionExpression[53,106] async
      params: Identifier[75,76] name="x"
      body: BlockStatement[104,106]
```

## prints {"mode":"beautify"}: code

```
async () => x;
async (x) => {};
```

## prints {"mode":"minify"}: code

```
async()=>x;async x=>{};
```

## prints {"mode":"copy"}: code

```
/* 1 */ async /* 2 */ (/* 3 */) /* 4 */=>x;

/* 1 */ async /* 2 */ (/* 3 */x/* 4 */) /* 5 */ => /* 6 */ {}

```

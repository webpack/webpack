## tokenizes: tokens

```
length 996482, sha256 01690259ff470888
delim[0,1] ident[1,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] dimension[10,31|10,29|29,31]number right-curly-bracket[31,32] delim[32,33] ident[33,35] left-curly-bracket[35,36] ident[36,41] colo
…
dent[155996,156001] left-curly-bracket[156001,156002] ident[156002,156007] colon[156007,156008] dimension[156008,156027|156008,156025|156025,156027]number right-curly-bracket[156027,156028] end=156028
```

## parses: tree

```
length 1799275, sha256 777b3231a26790e8
Stylesheet[0,156028]
  rules[0]: QualifiedRule[0,32] block[3,32]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="a0"
    declarations: Declaration[4,31] name="width" name[4,9] v
…
tions: Declaration[156002,156027] name="width" name[156002,156007] value[156008,156027]
      value: Dimension[156008,156027] name="em" value=714.2857142857143 name[156025,156027] value[156008,156025]
```

## prints {"mode":"beautify"}: code

```
length 191028, sha256 c7d7a6af2b4336fc
.a0 {
  width: 0.14285714285714285em;
}.a1 {
  width: 0.2857142857142857em;
}.a2 {
  width: 0.42857142857142855em;
}.a3 {
  width: 0.5714285714285714em;
}.a4 {
  width: 0.7142857142857143em;
}.a5 {
  
…
285714286em;
}.a4995 {
  width: 713.7142857142857em;
}.a4996 {
  width: 713.8571428571429em;
}.a4997 {
  width: 714em;
}.a4998 {
  width: 714.1428571428571em;
}.a4999 {
  width: 714.2857142857143em;
}
```

## prints {"mode":"minify"}: code

```
length 132825, sha256 b5cf9bbb5fce6219
.a0{width:.142857143em}.a1{width:.28571429em}.a2{width:.42857143em}.a3{width:.57142858em}.a4{width:.71428572em}.a5{width:.85714286em}.a6{width:1em}.a7{width:1.14285715em}.a8{width:1.2857143em}.a9{widt
…
3.2857143em}.a4993{width:713.42857143em}.a4994{width:713.5714286em}.a4995{width:713.7142857142857em}.a4996{width:713.8571429em}.a4997{width:714em}.a4998{width:714.1428572em}.a4999{width:714.2857143em}
```

## prints {"mode":"copy"}: code

```
length 156028, sha256 dd41f013a5a9e667
.a0{width:0.14285714285714285em}.a1{width:0.2857142857142857em}.a2{width:0.42857142857142855em}.a3{width:0.5714285714285714em}.a4{width:0.7142857142857143em}.a5{width:0.8571428571428571em}.a6{width:1e
…
4285714285714em}.a4994{width:713.5714285714286em}.a4995{width:713.7142857142857em}.a4996{width:713.8571428571429em}.a4997{width:714em}.a4998{width:714.1428571428571em}.a4999{width:714.2857142857143em}
```

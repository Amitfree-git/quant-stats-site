# L27 IC Decay、换手率、成本与容量

<section class="cor-daily" aria-labelledby="ic-decay-turnover-cost">
<h2 id="ic-decay-turnover-cost">IC Decay：信号衰减与换手的成本</h2>
<p class="cor-date">2027-01-02 · 约 8 分钟</p>
<p>上一课 L26 的小练习答案：C 单调递增，Q5−Q1=2.3 个百分点，无法确定 Top20 收益。本课继续问：因子有预测能力，是否能在可交易时点、扣除成本后实现净收益？以下投资数字均为虚构教学示例，不承诺收益。</p>
<h3 id="decay-fixed-horizon">1. IC 衰减：固定未来收益窗口，再改变执行延迟</h3>
<p>在相同形成日样本、股票池规则与相同的一日收益窗口长度下，从形成日起分别延迟 0、1、3、5 个交易日，计算当初的因子排名与延迟后该日收益排名的相关系数，并对各形成日取平均。延迟 0 表示最早可实现的入场时点，而不是用尚不可得的收盘信息同价成交。</p>
<p>$$IC^{delay}(d,h)=Corr(F_t,R_{t+d\to t+d+h})$$</p>
<p>例中固定 $h=1$ 日，延迟 $d$ 为 0、1、3、5 日，平均 Rank IC 依次为 0.08、0.06、0.03、0.01。这里的 Corr 采用秩相关。累计 20 日 IC 包含早期收益信息；延迟或增量 IC 检验信号在更晚时段是否仍有预测力，累计 IC 并不是各日 IC 的和。</p>
<figure class="cor-figure"><a href="../../assets/images/ic-decay-turnover-cost-20270102.png" target="_blank" rel="noopener"><img src="../../assets/images/ic-decay-turnover-cost-20270102.png" width="1440" height="1000" loading="lazy" alt="固定持有一天的平均Rank IC随执行延迟0、1、3、5天依次为0.08、0.06、0.03、0.01。Top20等权快策略换4只，买卖各20%，实际双边成交40%，毛收益7bp、成本4bp、净收益3bp。慢策略换1只，买卖各5%，实际成交10%，毛收益5bp、成本1bp、净收益4bp。" /></a><figcaption>延迟 IC 与净收益是不同维度。上图与下方策略比较均是独立的虚构示例。点击查看原图。</figcaption></figure>
<h3 id="decay-turnover-definition">2. 换手率和实际交易金额不能混用</h3>
<p>假设同时比较两个 Top20 全投资长仓等权策略，每股 5%，同一周各只调仓一次，无自然价格漂移、无外部现金流。快策略替换 4 只，卖出 20% 的净值、买入 20%；慢策略替换 1 只，买卖各占 5%。设 $\Delta w_i$ 为同一调仓前净值口径下目标权重减去漂移后旧权重；本例忽略漂移。</p>
<p>$$\tau=\frac12\sum_i|\Delta w_i|,\qquad G=\sum_i|\Delta w_i|=2\tau$$</p>
<p>半和换手率 $\tau$ 是 20%、5%，实际买卖总成交额占净值 $G$ 是 40%、10%。非全投资、多空、现金流或权重归一改变时，应以实际买入和卖出成交金额为准，不能将本例直接推广。</p>
<h3 id="decay-net-cost">3. 每一元成交都要计成本</h3>
<p>1 bp（基点）= 0.01%；10 bp=0.1%。在这个线性教学例中，每买入或卖出 1 元都承担同样的 10 bp 成本，暂不另计其他费用或市场冲击。费用均以同一调仓前净值计，净收益按毛收益减去该成本计算。</p>
<p>$$Cost=c_b B+c_s S,\qquad R^{net}=R^{gross}-Cost$$</p>
<p>$B$、$S$ 分别是买入金额、卖出金额占净值的比例；$c_b$、$c_s$ 对应每单位实际买入、卖出的成本率。在买卖平衡且费率相同 $c_b=c_s=c$ 时，$Cost=cG=2c\tau$，每单位半和换手的成本率是 $2c$，不是 $c$。</p>
<div class="table-wrap"><table><thead><tr><th>策略</th><th>半和换手率</th><th>实际成交额/净值</th><th>毛收益</th><th>成本</th><th>净收益</th></tr></thead><tbody><tr><td>快：换4只</td><td>20%</td><td>40%</td><td>7 bp</td><td>4 bp</td><td>3 bp</td></tr><tr><td>慢：换1只</td><td>5%</td><td>10%</td><td>5 bp</td><td>1 bp</td><td>4 bp</td></tr></tbody></table></div>
<p>快策略毛收益较高，但扣费后慢策略领先。若买卖费用不同，应分别计算实际买入、卖出金额，且不要重复扣除已包含在净收益中的费用。</p>
<h3 id="decay-capacity">4. 交易容量有什么关系？</h3>
<p>同样的信号运用在不同资金规模，单个标的的成交占过去平均成交额（ADV）的比例可能不同，流动性、价差和非线性市场冲击也会改变净收益。容量是策略、资产、执行周期与允许成本的共同结果，不是固定常数。实际验证应事先固定调仓规则，使用样本外信号衰减、净收益、风险、换手与容量压力测试，同时消除因子可用时点与成交时点错配。</p>
<h3 id="decay-cost-practice">5. 小练习</h3>
<p>如果每买入或卖出 1 元的成本从 10 bp 降为 5 bp，快、慢策略的净收益分别是多少？哪一个领先？</p>
<details id="decay-turnover-answer" class="callout callout-example"><summary>展开参考答案</summary><p>快策略成本 40% × 5 bp = 2 bp，净收益 7−2=5 bp；慢策略成本 10% × 5 bp = 0.5 bp，净收益 5−0.5=4.5 bp。快策略在这个成本假设和观察期中领先 0.5 bp。该结果说明比较对成本假设敏感，并非实盘策略推荐。</p></details>
</section>
